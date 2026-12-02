import { formatDateDDMMYYYY } from "../DateUtil";
import { DurationUtil } from "../DurationUtil";
import { LocalTimeHelper } from "../helpers/LocalTimeHelper";
import { capitalize } from "../TextUtils";
import { defaultEnabledCompactionPatterns, EnabledCompactionPatterns } from "./CompactionPatterns";
import { DosageChoice, DosageParameter, DosagePeriodType, DosageStructure, DosageV2, DoseType, Precondition, UnlimitedDosageType, WeekdayLabel } from "./Dosage";
import { RenderingContext } from "./RenderingContext";

export class DosageRenderingTreeBuilder {
    static WEEKDAY_NAMES: Record<WeekdayLabel, string> = {
        Monday: "mandag",
        Tuesday: "tirsdag",
        Wednesday: "onsdag",
        Thursday: "torsdag",
        Friday: "fredag",
        Saturday: "lørdag",
        Sunday: "søndag"
    };
    static TIME_OF_DAY_NAMES: Record<"Morning" | "Noon" | "Evening" | "Night", string> = {
        Morning: "morgen",
        Noon: "middag",
        Evening: "aften",
        Night: "nat"
    };

    private compact: EnabledCompactionPatterns;

    public constructor(private dosage: DosageV2, private oneLine?: boolean) {
        this.compact = defaultEnabledCompactionPatterns; // TODO: Allow caller to pass disabled patterns
    }

    public render(ctx: RenderingContext) {
        const dosage = this.moveDeprecatedStuff(this.dosage);
        if (this.oneLine) {
            this.ensureDosageCanBeRenderedAsOneLine(dosage);
        }

        return this.renderDosage(ctx, dosage);
    }

    private ensureDosageCanBeRenderedAsOneLine(dosage: DosageV2) {
        if (dosage.Parameter?.length) {
            throw new OneLineDosageNotSupportedError("Dosage parameters not supported in one-line rendering");
        }

        // TODO: Check for other constructs that should not be supported in one-line rendering
    }

    private moveDeprecatedStuff(dosage: DosageV2) {
        // Move Dosage.DosagePeriod.(Fixed,PRN).Resctriction.MinimumDurationBetweenDoses -> Dosage.DosagePeriod.(Fixed,PRN).MinimumDurationBetweenDoses
        // Move Dosage.DosagePeriod.(Fixed,PRN).Resctriction.MaximumDailyDose -> *.UnlimitedDayDosage
        for (const period of (dosage.DosagePeriod || [])) {
            for (const ds of [period.Fixed, period.PRN].filter(Boolean)) {

                ds.Week?.forEach((week, index) => {
                    if (week.Index == null) {
                        week.Index = index + 1;
                    }
                });

                if (ds.Restriction?.MaximumDailyDose) {
                    const unlimitedDayDosages = findProperties(ds, "UnlimitedDayDosage") as UnlimitedDosageType[];
                    for (const unlimitedDayDosage of unlimitedDayDosages) {
                        if (!unlimitedDayDosage.MaximumDailyDose) {
                            unlimitedDayDosage.MaximumDailyDose = ds.Restriction.MaximumDailyDose;
                        }
                    }
                }

                if (ds.Restriction?.MinimumDurationBetweenDoses && !ds.MinimumDurationBetweenDoses) {
                    ds.MinimumDurationBetweenDoses = ds.Restriction?.MinimumDurationBetweenDoses;
                }
            }
        }
        return dosage;
    }

    private renderDosage(ctx: RenderingContext, dosage: DosageV2) {
        if (dosage.Precondition) {
            this.renderPrecondition(ctx, dosage.Precondition);
        }

        const validFrom = dosage.Precondition?.ValidFrom
            ? new Date(dosage.Precondition.ValidFrom)
            : dosage.Precondition?.UpdateValidFromUponHandover
                ? "udleveringstidspunkt"
                : undefined;

        if (dosage.AdministrationAccordingToSchemaInLocalSystem) {
            if (!this.oneLine) {
                const headerCtx = ctx.beginHeader();
                headerCtx.append(`dosering fra ${formatDateDDMMYYYY(dosage.AdministrationAccordingToSchemaInLocalSystem.StartDate)}`);
                if (dosage.AdministrationAccordingToSchemaInLocalSystem.EndDate) {
                    headerCtx.append(`til ${dosage.AdministrationAccordingToSchemaInLocalSystem.EndDate}`);
                }
            }
            ctx.append("efter skema");
        } else if (dosage.FreeText) {
            if (!this.oneLine) {
                const headerCtx = ctx.beginHeader();
                headerCtx.append(`dosering fra ${formatDateDDMMYYYY(dosage.FreeText.StartDate)}`);
                if (dosage.FreeText.EndDate) {
                    headerCtx.append(`til ${dosage.FreeText.EndDate}`);
                }
            }
            ctx.append(dosage.FreeText.Text);
        } else if (dosage.DosagePeriod) {
            dosage.DosagePeriod.forEach((period, index) => {
                const headerCtx = ctx.beginHeader();
                const pCtx = ctx.beginParagraph();

                if (this.oneLine && index > 0) {
                    pCtx.append("herefter");
                }

                if (period.Empty) {
                    this.renderDosagePeriodHeader(headerCtx, period, index > 0, validFrom);
                    this.renderEmptyPeriod(pCtx);
                } else if (period.Unspecified) {
                    this.renderDosagePeriodHeader(headerCtx, period, index > 0, validFrom);
                    this.renderUnspecifiedPeriod(pCtx);
                } else {
                    if (this.compact.IterationLongerThanPeriod && period.PeriodLength) {
                        if (period.Fixed?.IterationInterval > period.PeriodLength) {
                            period.Fixed.IterationInterval = 0;
                        }
                        if (period.PRN?.IterationInterval > period.PeriodLength) {
                            period.PRN.IterationInterval = 0;
                        }
                    }

                    // NOTE: If Fixed and PRN have different IterationInterval, we need to split period into 2 with separate headers!
                    // Also NOTE: If oneLine, we don't include iteration in the header (we append it to the end of the DosageStructure text)
                    const separateHeadersForFixedAndPRN = !this.oneLine && period.Fixed?.IterationInterval !== period.PRN?.IterationInterval;

                    if (!separateHeadersForFixedAndPRN) {
                        this.renderDosagePeriodHeader(headerCtx, period, index === 0, validFrom);
                        const onlyDay1 = this.compact.OnlyDay1
                            && this.isOnlyFirstDayDosage(period.Fixed, !!period.PeriodLengthFreeText, period.PeriodLength)
                            && this.isOnlyFirstDayDosage(period.PRN, !!period.PeriodLengthFreeText, period.PeriodLength);
                        const onlyWeek1 = this.compact.OnlyDay1
                            && this.isOnlyFirstWeekDosage(period.Fixed, period.PeriodLength)
                            && this.isOnlyFirstWeekDosage(period.PRN, period.PeriodLength);

                        if (!onlyDay1 && !onlyWeek1 && !this.oneLine) {
                            this.renderIteration(headerCtx, period.Fixed || period.PRN)
                        }
                    }

                    for (const [dosageStructure, isPRN] of [
                        [period.Fixed, false],
                        [period.PRN, true],
                    ] as const) {
                        if (!dosageStructure) {
                            continue;
                        }

                        const onlyDay1 = this.compact.OnlyDay1 && this.isOnlyFirstDayDosage(dosageStructure, !!period.PeriodLengthFreeText, period.PeriodLength);
                        const onlyWeek1 = this.compact.OnlyDay1 && this.isOnlyFirstWeekDosage(dosageStructure, period.PeriodLength);

                        if (separateHeadersForFixedAndPRN) {
                            this.renderDosagePeriodHeader(headerCtx, period, index === 0, validFrom);
                            if (!onlyDay1 && !onlyWeek1) {
                                // Not just day 1 -> put iteration in header
                                this.renderIteration(headerCtx, dosageStructure);
                            }
                        }

                        this.renderDosageStructure(pCtx, dosageStructure, onlyDay1, onlyWeek1, isPRN);
                    }
                }

                if (this.oneLine && index < dosage.DosagePeriod.length - 1) {
                    this.renderDuration(pCtx, period);
                }
            });
        }

        if (dosage.IsSelfAdministration) {
            ctx.append("selvstyrende");
        }

        if (dosage.Parameter) {
            for (const parameter of dosage.Parameter) {
                this.renderParameter(ctx, parameter);
            }
        }
    }

    renderDosagePeriodHeader(ctx: RenderingContext, period: DosagePeriodType, firstPeriod: boolean, validFrom: Date | string) {
        if (!this.oneLine) {
            ctx.append("dosering");
            if (firstPeriod && validFrom) {
                const validFromText = validFrom instanceof Date
                    ? formatDateDDMMYYYY(validFrom)
                    : validFrom;
                ctx.append(`fra ${validFromText}`);
            }
            if (period.PeriodLength || period.PeriodLengthFreeText) {
                this.renderDuration(ctx, period);
            } else if (!firstPeriod) {
                ctx.append("herefter");
            }
        }
    }

    renderIteration(ctx: RenderingContext, dosageStructure: DosageStructure) {
        const interval = dosageStructure.IterationInterval;
        if (interval) {
            if (dosageStructure.Week) {
                const weekInterval = interval / 7;
                if (weekInterval === 1) {
                    ctx.append(`- gentages hver uge`);
                } else {
                    ctx.append(`- gentages hver ${weekInterval}. uge`);
                }
            } else {
                if (dosageStructure.IterationInterval === 1) {
                    // ctx.append("- dagligt");
                } else {
                    ctx.append(`- gentages hver ${interval}. dag`);
                }
            }
        } else {
            // ctx.append("1 gang");
        }
    }

    renderPrecondition(ctx: RenderingContext, precondition: Precondition) {
        if (precondition.PRNTrigger || precondition.EpisodicTreatment) {
            ctx = ctx.begin({ name: "precondition", join: "comma" });

            if (precondition.PRNTrigger) {
                ctx.append(`Betingelse for påbegyndt behandling: ${capitalize(precondition.PRNTrigger)}`);
            }

            if (precondition.EpisodicTreatment) {
                ctx.append(`PN-kur med startbetingelse ${precondition.EpisodicTreatment.Trigger}`);
                if (precondition.EpisodicTreatment.MinimumDaysBetweenEpisodes) {
                    ctx.append(`minimum ${precondition.EpisodicTreatment.MinimumDaysBetweenEpisodes} dage imellem behandlinger`)
                }
            }

        }
    }

    renderParameter(ctx: RenderingContext, parameter: DosageParameter) {
        ctx = ctx.begin({ name: "parameter", join: "capitalize-newline" });
        const tableCtx = ctx.beginTable();

        const captionCtx = tableCtx.beginCaption();
        captionCtx.append(parameter.ParameterName);
        if (parameter.ParameterLabel) {
            captionCtx.begin({ name: "parameter-label" }).append(`${parameter.ParameterLabel}`);
        }

        const tableHead = tableCtx.beginTableHead();
        tableHead.append("Fra værdi");
        tableHead.append("Dosis/instruks");

        for (const row of parameter.ParameterSchema?.ParametricQuantity) {
            const tableRow = tableCtx.beginTableRow();

            // Key column
            if (row.Criterion) {
                tableRow.append(row.Criterion);
            } else if (row.FromValue != null) {
                tableRow.append(String(row.FromValue) + (parameter.ParameterUnit
                    ? ` ${parameter.ParameterUnit}`
                    : ""));

            } else {
                tableRow.append("");
            }

            // Value column
            let value;
            if (row.Quantity != null) {
                value = `${row.Quantity} ${this.getUnit(ctx, row.Quantity === 1)}`;
            } else if (row.MinimumQuantity != null || row.MaximumQuantity != null) {
                value = `${row.MinimumQuantity} - ${row.MaximumQuantity} ${this.getUnit(ctx, true)}`;
            } else {
                value = row.Instruction || "";
            }
            tableRow.append(value);
        }
    }

    private renderEmptyPeriod(ctx: RenderingContext) {
        ctx.append("ingen dosering");
    }

    private renderUnspecifiedPeriod(ctx: RenderingContext) {
        ctx.append("dosering ikke angivet");
    }

    private renderDosageStructure(ctx: RenderingContext, dosageStructure: DosageStructure, onlyDay1: boolean, onlyWeek1: boolean, prn: boolean) {

        const dotSeparatedCtx = ctx.begin({ name: "dosage-structure", join: "dot" });
        const commaSeparatedCtx = dotSeparatedCtx.begin({ name: "dosage-structure", join: "comma" });
        const coreCtx = commaSeparatedCtx.begin();

        if (dosageStructure.Day?.length > 0) {
            this.renderDays(onlyDay1, dosageStructure, coreCtx, prn);

        } else if (dosageStructure.Week) {
            this.renderWeeks(onlyWeek1, dosageStructure, coreCtx, prn);

        } else if (dosageStructure.UnspecifiedDay) {
            this.renderDosageChoice(coreCtx, dosageStructure.UnspecifiedDay.Dosage, prn);
            coreCtx.append("på valgfri dag");
        }

        if (dosageStructure.MinimumDurationBetweenDoses) {
            commaSeparatedCtx.append(`mindst ${DurationUtil.formatMinutes(dosageStructure.MinimumDurationBetweenDoses)} imellem doser`);
        }

        if (dosageStructure.Instruction) {
            dotSeparatedCtx.begin({ name: "instruction" })
                .append("Instruks:")
                .append(capitalize(dosageStructure.Instruction));
        }
    }

    private renderDays(onlyDay1: boolean, dosageStructure: DosageStructure, ctx: RenderingContext, prn: boolean) {
        const singlePartOfDay: string = this.getUniquePartOfDay(dosageStructure.Day.map(day => day.Dosage));
        const partOfDayAtEnd = this.oneLine && singlePartOfDay && onlyDay1;
        const repeatedDailyDosage = dosageStructure.IterationInterval === 1;
        // Maybe: Optimize if all all (non-empty) days have the same dosages -> 1 tablet morgen og 2 tabletter aften dag 1, 2 og 3 ???

        if (onlyDay1) {
            this.renderDosageChoice(ctx, dosageStructure.Day[0].Dosage, prn, !partOfDayAtEnd, repeatedDailyDosage);
        } else {
            const defListCtx = ctx.beginDefinitionList();
            for (const day of dosageStructure.Day) {
                const defDataCtx = defListCtx.beginDefinition({ term: `dag ${day.Index}` });

                this.renderDosageChoice(defDataCtx, day.Dosage, prn, !partOfDayAtEnd, repeatedDailyDosage);
            }
        }

        if (dosageStructure.IterationInterval) {
            if (dosageStructure.IterationInterval === 1) {
                if (partOfDayAtEnd) {
                    ctx.append(DosageRenderingTreeBuilder.TIME_OF_DAY_NAMES[singlePartOfDay]); // morgen
                }
            } else {
                if (partOfDayAtEnd) {
                    ctx.append(DosageRenderingTreeBuilder.TIME_OF_DAY_NAMES[singlePartOfDay]); // morgen
                }
                if (this.oneLine || onlyDay1) {
                    // If oneLine, there is no header showing repetition
                    ctx.append(`hver ${dosageStructure.IterationInterval}. dag`); // hver 2. dag
                }
            }
        } else {
            if (partOfDayAtEnd) {
                ctx.append(DosageRenderingTreeBuilder.TIME_OF_DAY_NAMES[singlePartOfDay]);
            }
        }
    }

    private renderWeeks(onlyWeek1: boolean, dosageStructure: DosageStructure, ctx: RenderingContext, prn: boolean) {
        const weeks = onlyWeek1
            ? dosageStructure.Week.filter(week => week.Index === 1)
            : dosageStructure.Week;
        const weekdayLabels = new Set(
            weeks.flatMap(week => week.Weekday.map(weekday => weekday.Label)
            )
        );
        const singleWeekday = weekdayLabels.size === 1
            ? DosageRenderingTreeBuilder.WEEKDAY_NAMES[weekdayLabels.values().next().value]
            : undefined;

        const weekdayAtEnd = this.oneLine && dosageStructure.IterationInterval && singleWeekday && (onlyWeek1 || weeks.length === 1);

        if (weekdayAtEnd) {
            // Weekday will be mentioned at end, so we need a list, not a definition list
            const listCtx = ctx.begin({ join: "comma-and" });
            for (const week of weeks) {
                if (onlyWeek1 && week.Index !== 1) continue;
                for (const weekDay of week.Weekday) {
                    const weekDayCtx = listCtx.begin();

                    // For week days, it seems misleading to add "dagligt" to each day when dosage is "once per day"
                    const onlyOneTimePerDay = weekDay.Dosage.TimesPerDayDosage?.TimesPerDay === 1;

                    this.renderDosageChoice(weekDayCtx, weekDay.Dosage, prn, !onlyOneTimePerDay);
                }
            }
        } else {
            const defListCtx = ctx.beginDefinitionList();
            for (const week of weeks) {
                if (onlyWeek1 && week.Index !== 1) continue;
                for (const weekDay of week.Weekday) {
                    const weekLabel = onlyWeek1 ? "" : `uge ${week.Index}, `;
                    const defDataCtx = defListCtx.beginDefinition({ term: `${weekLabel}${DosageRenderingTreeBuilder.WEEKDAY_NAMES[weekDay.Label]}` });

                    // For week days, it seems misleading to add "dagligt" to each day when dosage is "once per day"
                    const onlyOneTimePerDay = weekDay.Dosage.TimesPerDayDosage?.TimesPerDay === 1;

                    this.renderDosageChoice(defDataCtx, weekDay.Dosage, prn, !onlyOneTimePerDay);
                }
            }
        }

        if (this.oneLine) {
            // Render iteration here if oneLine
            const weekIteration = dosageStructure.IterationInterval / 7;
            if (weekdayAtEnd) {
                if (weekIteration === 1) {
                    ctx.append(`hver ${singleWeekday}`);
                } else {
                    ctx.append(`hver ${weekIteration}. ${singleWeekday}`);
                }
            } else {
                if (weekIteration === 1) {
                    ctx.append("hver uge");
                } else if (weekIteration > 1) {
                    ctx.append(`hver ${weekIteration}. uge`);
                }
            }
        } else if (onlyWeek1 && dosageStructure.IterationInterval > 7) {
            ctx.append(`hver ${dosageStructure.IterationInterval / 7}. uge`);
        }
    }

    isOnlyFirstDayDosage(dosageStructure: DosageStructure, hasFreeTextPeriodLength: boolean, periodLength?: number) {
        if (!dosageStructure) {
            return true;
        }

        if (dosageStructure.Day) {
            if (dosageStructure.IterationInterval === 1) {
                return true;
            }

            if (dosageStructure.IterationInterval) {
                if (!dosageStructure.Day.find(day => day.Index !== 1)) {
                    // Any non-zero iteration interval, but only dosage on day 1
                    return true;
                }
            } else {
                // Non-iterated
                return periodLength === 1;
            }
        }
    }

    isOnlyFirstWeekDosage(dosageStructure: DosageStructure, periodLength?: number) {
        if (!dosageStructure) {
            return true;
        }

        if (dosageStructure.Week) {
            if (dosageStructure.IterationInterval === 7) {
                return true;
            }

            if (dosageStructure.IterationInterval) {
                return !dosageStructure.Week.some(week => week.Index !== 1);
            }

            return periodLength <= 7 && !dosageStructure.Week.some(week => week.Index !== 1);
        }
    }

    getUniquePartOfDay(dosageChoices: DosageChoice[]): string {
        const result = dosageChoices.map(dosageChoice => this.isSinglePartOfDay(dosageChoice))
        return new Set(result).size === 1 ? result[0] : undefined;
    }


    isSinglePartOfDay(dosageChoice: DosageChoice): string {
        if (dosageChoice.PartOfDayDosage
            && !dosageChoice.TimeOfDayDosage
            && !dosageChoice.TimesPerDayDosage
            && !dosageChoice.UnlimitedDayDosage) {

            const partOfDayKeys = Object.keys(dosageChoice.PartOfDayDosage);
            if (partOfDayKeys.length === 1) {
                return partOfDayKeys[0];
            }
        }
    }

    private renderDosageChoice(ctx: RenderingContext, dosageChoice: DosageChoice, prn: boolean, includeTime = true, repeatedDailyDosage = false) {
        const dosesAndTimes: { dose: DoseType, time: string, commentOnAmout?: string }[] = [];

        if (!includeTime) {
            includeTime = undefined;
        }

        if (dosageChoice.PartOfDayDosage) {
            const partOfDayDosage = dosageChoice.PartOfDayDosage;

            if (dosageChoice.PartOfDayDosage.Morning) {
                dosesAndTimes.push({ dose: partOfDayDosage.Morning, time: includeTime && "morgen" });
            }
            if (dosageChoice.PartOfDayDosage.Noon) {
                dosesAndTimes.push({ dose: partOfDayDosage.Noon, time: includeTime && "middag" });
            }
            if (dosageChoice.PartOfDayDosage.Evening) {
                dosesAndTimes.push({ dose: partOfDayDosage.Evening, time: includeTime && "aften" });
            }
            if (dosageChoice.PartOfDayDosage.Night) {
                dosesAndTimes.push({ dose: partOfDayDosage.Night, time: includeTime && "nat" });
            }
        }

        if (dosageChoice.TimeOfDayDosage) {
            for (const timeOfDayDose of dosageChoice.TimeOfDayDosage) {
                dosesAndTimes.push({ dose: timeOfDayDose, time: includeTime && "kl. " + LocalTimeHelper.toString(timeOfDayDose.Time) });
            }
        }

        if (dosageChoice.TimesPerDayDosage) {
            const timesPerDay = dosageChoice.TimesPerDayDosage.TimesPerDay;
            let time;
            if (timesPerDay === 1) {
                time = "";
            } else if (prn) {
                time = (`højst ${timesPerDay} gange`);
            } else {
                time = `${timesPerDay} gange`;
            }

            if (repeatedDailyDosage) {
                time += time ? " dagligt" : "dagligt";
            }

            dosesAndTimes.push({ dose: dosageChoice.TimesPerDayDosage, time: includeTime && time });
        }

        if (dosageChoice.UnlimitedDayDosage) {
            const unlimited = dosageChoice.UnlimitedDayDosage;
            const hasMaximum = unlimited.MaximumDailyDose != null;
            const time = hasMaximum
                ? `, max ${unlimited.MaximumDailyDose} pr. døgn`
                : prn ? "ubegrænset antal gange" : "kontinuerligt";

            dosesAndTimes.push({
                dose: unlimited,
                time: time,
                commentOnAmout: !hasMaximum && !prn ? "pr. døgn" : undefined
            });
        }

        if (dosesAndTimes.length && this.compact.AllDosesEqualWithinDay && this.allDosesAreEqual(dosesAndTimes.map(dt => dt.dose))) {
            this.renderDose(ctx, dosesAndTimes[0].dose, prn, dosesAndTimes[0].commentOnAmout);
            const listCtx = ctx.begin({ join: "comma-and" });
            for (const doseAndTime of dosesAndTimes) {
                if (doseAndTime.time) {
                    listCtx.begin().append(doseAndTime.time);
                }
            }
        } else {
            const listCtx = ctx.begin({ join: "comma-and" });
            for (let i = 0; i < dosesAndTimes.length; i++) {
                const itemCtx = listCtx.begin();
                this.renderDose(itemCtx, dosesAndTimes[i].dose, prn, dosesAndTimes[i].commentOnAmout);
                if (dosesAndTimes[i].time) {
                    itemCtx.append(dosesAndTimes[i].time);
                }
            }
        }
    }

    private allDosesAreEqual(doses: DoseType[]) {
        const presentDoses = doses.filter(d => !!d);
        const allEqual =
            presentDoses.length <= 1 ||
            presentDoses.slice(1).every(dose => dose.AccordingToParameterSchema === doses[0].AccordingToParameterSchema
                && dose.Infusion === doses[0].Infusion
                && dose.MinimumQuantity === doses[0].MinimumQuantity
                && dose.MaximumQuantity === doses[0].MaximumQuantity
                && dose.Quantity === doses[0].Quantity
            );
        return allEqual;
    }

    private renderDose(ctx: RenderingContext, dose: DoseType, prn: boolean, commentOnAmount?: string) {
        const commaSeparatedCtx = ctx.begin({ join: "comma" });
        const quantityCtx = commaSeparatedCtx.begin();

        if (dose.Quantity != null) {
            quantityCtx.append(String(dose.Quantity));
            quantityCtx.append(this.getUnit(quantityCtx, dose.Quantity === 1));
            if (commentOnAmount) {
                quantityCtx.append(`${commentOnAmount}`);
            }

        } else if (dose.MinimumQuantity != null || dose.MaximumQuantity != null) {
            quantityCtx.append(`${dose.MinimumQuantity} - ${dose.MaximumQuantity}`);
            quantityCtx.append(this.getUnit(quantityCtx, false));
            if (commentOnAmount) {
                quantityCtx.append(`${commentOnAmount}`);
            }

        } else if (dose.AccordingToParameterSchema) {
            quantityCtx.append(`antal ${this.getUnit(quantityCtx, false)} i henhold til ${dose.AccordingToParameterSchema}`);
        }

        if (prn) {
            quantityCtx.append("efter behov");
        }

        if (dose.Infusion) {
            const infusionCtx = commaSeparatedCtx.begin({ join: "comma" });
            const infusion = dose.Infusion;
            if (infusion.Duration != null) {
                infusionCtx.append(`over ${infusion.Duration} min`);
            } else if (infusion.MinimumDuration != null || infusion.MaximumDuration != null) {
                infusionCtx.append(`over ${infusion.MinimumDuration} - ${infusion.MaximumDuration} min`);
            } else if (infusion.InfusionRate != null) {
                infusionCtx.append(`indløbsrate ${infusion.InfusionRate} ml/t`);
            } else if (infusion.MinimumInfusionRate != null || infusion.MaximumInfusionRate != null) {
                infusionCtx.append(`indløbsrate ${infusion.MinimumInfusionRate} - ${infusion.MaximumInfusionRate} ml/t`);
            }
        }
    }

    private getUnit(ctx: RenderingContext, singular: boolean) {
        if (this.dosage.UnitTexts) {
            return singular ? this.dosage.UnitTexts.Singular : this.dosage.UnitTexts.Plural;
        } else {
            return this.dosage.UnitText;
        }
    }

    private getUnits(ctx: RenderingContext) {
        if (this.dosage.UnitTexts) {
            const singular = this.dosage.UnitTexts.Singular;
            const plural = this.dosage.UnitTexts.Plural;

            return singular === plural
                ? singular
                : singular + "/" + plural;
        } else {
            return this.dosage.UnitText;
        }
    }

    private renderDuration(ctx: RenderingContext, period: DosagePeriodType) {
        if (period.PeriodLengthFreeText) {
            ctx.append(period.PeriodLengthFreeText);
        } else if (period.PeriodLength) {
            ctx.append(`i ${period.PeriodLength} ${period.PeriodLength === 1 ? "dag" : "dage"}`)
        }
    }
}

export class OneLineDosageNotSupportedError extends Error {
    public constructor(message: string) {
        super(message);
        this.name = "OneLineDosageNotSupportedError";
        Object.setPrototypeOf(this, OneLineDosageNotSupportedError.prototype);
    }
}

function findProperties(
    obj: unknown,
    propertyName: string
): unknown[] {
    const results: unknown[] = [];

    function walk(value: unknown) {
        if (value === null || typeof value !== "object") return;

        for (const [key, child] of Object.entries(value)) {
            if (key === propertyName) {
                results.push(child);
            }

            walk(child);
        }
    }

    walk(obj);
    return results;
}
