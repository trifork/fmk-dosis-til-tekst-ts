import { expect } from "chai";
import { DosageV2 } from "../../../main/ts/dosagerenderer/Dosage";
import { DefaultDosageRendererFactory } from "../../../main/ts/dosagerenderer/DefaultDosageRendererFactory";

describe("new dosage features, multi-line rendering", () => {
    const renderer = new DefaultDosageRendererFactory().getDosageRenderer({ oneLine: false });

    it("daily fixed part-of-day dosage with minimum-spacing and instruction", () => {
        const dosage: DosageV2 = {
            "DosagePeriod": [
                {
                    "Fixed": {
                        "MinimumDurationBetweenDoses": 60,
                        "Instruction": "Tages ved måltid",
                        "IterationInterval": 1,
                        "Day": [
                            {
                                "Index": 1,
                                "Dosage": {
                                    "PartOfDayDosage": {
                                        "Morning": {
                                            "Quantity": 1
                                        },
                                        "Evening": {
                                            "Quantity": 2
                                        },
                                        "Night": {
                                            "Quantity": 1
                                        }
                                    }
                                }
                            }
                        ]
                    }
                }
            ],
            "Precondition": {
                "ValidFrom": "2026-09-21"
            },
            "UnitTexts": {
                "Singular": "dråbe",
                "Plural": "dråber"
            }
        };
        expect(renderer.render(dosage)).to.equal("Dosering fra 21-09-2026:\n1 dråbe morgen, 2 dråber aften og 1 dråbe nat, mindst 1 time imellem doser. Instruks: Tages ved måltid");
    });

    it("daily fixed times-per-day dosage with minimum-spacing with parameter schema", () => {
        const dosage: DosageV2 = {
            "DosagePeriod": [
                {
                    "Fixed": {
                        "MinimumDurationBetweenDoses": 75,
                        "IterationInterval": 1,
                        "Day": [
                            {
                                "Index": 1,
                                "Dosage": {
                                    "TimesPerDayDosage": {
                                        "AccordingToParameterSchema": "Smertetabel (første bud)",
                                        "TimesPerDay": 2
                                    }
                                }
                            }
                        ]
                    }
                }
            ],
            "Parameter": [
                {
                    "ParameterName": "Smertetabel",
                    "ParameterLabel": "første bud",
                    "ParameterUnit": "stk",
                    "ParameterSchema": {
                        "ParametricQuantity": [
                            {
                                "FromValue": 1,
                                "Quantity": 10
                            },
                            {
                                "FromValue": 2,
                                "Quantity": 20
                            },
                            {
                                "FromValue": 10,
                                "Instruction": "tal med lægen"
                            },
                            {
                                "FromValue": 17
                            }
                        ]
                    }
                }
            ],
            "Precondition": {
                "ValidFrom": "2026-09-21",
                "EpisodicTreatment": {
                    "Trigger": "ved feber",
                    "MinimumDaysBetweenEpisodes": 20
                }
            },
            "UnitTexts": {
                "Singular": "mg",
                "Plural": "mg"
            }
        };
        expect(renderer.render(dosage)).to.equal("PN-kur med startbetingelse ved feber, minimum 20 dage imellem behandlinger\n\nDosering fra 21-09-2026:\nantal mg i henhold til Smertetabel (første bud) 2 gange dagligt, mindst 1 time og 15 minutter imellem doser\nSmertetabel første bud\n Fra værdi  Dosis/instruks \n     1 stk           10 mg \n     2 stk           20 mg \n    10 stk   tal med lægen \n    17 stk                 ");
    });

    it("daily fixed unlimited dosage (variant 1)", () => {
        const dosage: DosageV2 = {
            "DosagePeriod": [
                {
                    "Fixed": {
                        "IterationInterval": 1,
                        "Day": [
                            {
                                "Index": 1,
                                "Dosage": {
                                    "UnlimitedDayDosage": {
                                        "Quantity": 480,
                                        "Infusion": {
                                            "InfusionRate": 20
                                        }
                                    }
                                }
                            }
                        ]
                    }
                }
            ],
            "Precondition": {
                "ValidFrom": "2026-09-22"
            },
            "UnitTexts": {
                "Singular": "ml",
                "Plural": "ml"
            }
        };
        expect(renderer.render(dosage)).to.equal("Dosering fra 22-09-2026:\n480 ml pr. døgn, indløbsrate 20 ml/t kontinuerligt");
    });

    it("daily PRN unlimited dosage", () => {
        const dosage: DosageV2 = {
            "DosagePeriod": [
                {
                    "PRN": {
                        "IterationInterval": 1,
                        "Day": [
                            {
                                "Index": 1,
                                "Dosage": {
                                    "UnlimitedDayDosage": {
                                        "Quantity": 30,
                                        "MaximumDailyDose": 240,
                                        "Infusion": {
                                            "InfusionRate": 20
                                        }
                                    }
                                }
                            }
                        ]
                    }
                }
            ],
            "Precondition": {
                "ValidFrom": "2026-09-22"
            },
            "UnitTexts": {
                "Singular": "ml",
                "Plural": "ml"
            }
        };
        expect(renderer.render(dosage)).to.equal("Dosering fra 22-09-2026:\n30 ml efter behov, indløbsrate 20 ml/t , max 240 pr. døgn");
    });

    it("daily fixed unlimited dosage (variant 2)", () => {
        const dosage: DosageV2 = {
            "DosagePeriod": [
                {
                    "Fixed": {
                        "IterationInterval": 1,
                        "Day": [
                            {
                                "Index": 1,
                                "Dosage": {
                                    "UnlimitedDayDosage": {
                                        "Quantity": 480,
                                        "Infusion": {
                                            "InfusionRate": 20
                                        }
                                    }
                                }
                            }
                        ]
                    }
                }
            ],
            "Precondition": {
                "ValidFrom": "2026-09-22"
            },
            "UnitTexts": {
                "Singular": "ml",
                "Plural": "ml"
            }
        };
        expect(renderer.render(dosage)).to.equal("Dosering fra 22-09-2026:\n480 ml pr. døgn, indløbsrate 20 ml/t kontinuerligt");
    });

    it("daily fixed times-per-day dosage", () => {
        const dosage: DosageV2 = {
            "DosagePeriod": [
                {
                    "Fixed": {
                        "IterationInterval": 1,
                        "Day": [
                            {
                                "Index": 1,
                                "Dosage": {
                                    "TimesPerDayDosage": {
                                        "TimesPerDay": 1,
                                        "Quantity": 30,
                                        "Infusion": {
                                            "InfusionRate": 20
                                        }
                                    }
                                }
                            }
                        ]
                    }
                }
            ],
            "Precondition": {
                "ValidFrom": "2026-09-22"
            },
            "UnitTexts": {
                "Singular": "ml",
                "Plural": "ml"
            }
        };
        expect(renderer.render(dosage)).to.equal("Dosering fra 22-09-2026:\n30 ml, indløbsrate 20 ml/t dagligt");
    });
});
