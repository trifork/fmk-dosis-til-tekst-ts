import { expect } from "chai";
import { Dosage } from "../../../main/ts/dto/Dosage";
import { DefaultDosageRendererFactory } from "../../../main/ts/dosagerenderer/DefaultDosageRendererFactory";
import { OldToNewDosageConverter } from "../../../main/ts/helpers/OldToNewDosageConverter";

describe("FMK 1.4.4 short text examples", () => {
    const renderer = new DefaultDosageRendererFactory().getDosageRenderer({ oneLine: true });
    const converter = new OldToNewDosageConverter();

    it("daily part-of-day dosage (variant 1)", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "structures": [
                    {
                        "iterationInterval": 1,
                        "startDate": "2018-12-04",
                        "endDate": "2019-01-19",
                        "days": [
                            {
                                "dayNumber": 1,
                                "allDoses": [
                                    {
                                        "type": "NightDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("1 tablet nat");
    });

    it("daily part-of-day dosage (variant 2)", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "structures": [
                    {
                        "iterationInterval": 1,
                        "startDate": "2018-12-04",
                        "endDate": "2019-01-19",
                        "days": [
                            {
                                "dayNumber": 1,
                                "allDoses": [
                                    {
                                        "type": "MorningDoseWrapper",
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": false
                                    },
                                    {
                                        "type": "NoonDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": false
                                    },
                                    {
                                        "type": "EveningDoseWrapper",
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": false
                                    },
                                    {
                                        "type": "NightDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("2 tabletter morgen, 1 tablet middag, 2 tabletter aften og 1 tablet nat");
    });

    it("daily timed dosage", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "structures": [
                    {
                        "iterationInterval": 1,
                        "startDate": "2018-12-04",
                        "days": [
                            {
                                "dayNumber": 1,
                                "allDoses": [
                                    {
                                        "type": "TimedDoseWrapper",
                                        "time": {
                                            "hour": 8,
                                            "minute": 0,
                                            "second": 0
                                        },
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": false
                                    },
                                    {
                                        "type": "TimedDoseWrapper",
                                        "time": {
                                            "hour": 12,
                                            "minute": 30,
                                            "second": 0
                                        },
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("1 tablet kl. 8:00 og 2 tabletter kl. 12:30");
    });

    it("daily part-of-day and timed dosage (variant 1)", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "structures": [
                    {
                        "iterationInterval": 1,
                        "startDate": "2018-12-04",
                        "days": [
                            {
                                "dayNumber": 1,
                                "allDoses": [
                                    {
                                        "type": "TimedDoseWrapper",
                                        "time": {
                                            "hour": 12,
                                            "minute": 30,
                                            "second": 0
                                        },
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": false
                                    },
                                    {
                                        "type": "MorningDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("1 tablet morgen og 2 tabletter kl. 12:30");
    });

    it("daily part-of-day and timed dosage (variant 2)", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "structures": [
                    {
                        "iterationInterval": 1,
                        "startDate": "2018-12-04",
                        "days": [
                            {
                                "dayNumber": 1,
                                "allDoses": [
                                    {
                                        "type": "TimedDoseWrapper",
                                        "time": {
                                            "hour": 3,
                                            "minute": 1,
                                            "second": 0
                                        },
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": false
                                    },
                                    {
                                        "type": "MorningDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("1 tablet morgen og 2 tabletter kl. 3:01");
    });

    it("daily part-of-day and timed dosage (variant 3)", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "structures": [
                    {
                        "iterationInterval": 1,
                        "startDate": "2018-12-04",
                        "days": [
                            {
                                "dayNumber": 1,
                                "allDoses": [
                                    {
                                        "type": "TimedDoseWrapper",
                                        "time": {
                                            "hour": 21,
                                            "minute": 1,
                                            "second": 0
                                        },
                                        "doseQuantity": 4,
                                        "isAccordingToNeed": false
                                    },
                                    {
                                        "type": "TimedDoseWrapper",
                                        "time": {
                                            "hour": 3,
                                            "minute": 1,
                                            "second": 0
                                        },
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": false
                                    },
                                    {
                                        "type": "TimedDoseWrapper",
                                        "time": {
                                            "hour": 15,
                                            "minute": 1,
                                            "second": 0
                                        },
                                        "doseQuantity": 3,
                                        "isAccordingToNeed": false
                                    },
                                    {
                                        "type": "TimedDoseWrapper",
                                        "time": {
                                            "hour": 9,
                                            "minute": 1,
                                            "second": 0
                                        },
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": false
                                    },
                                    {
                                        "type": "NightDoseWrapper",
                                        "doseQuantity": 5,
                                        "isAccordingToNeed": false
                                    },
                                    {
                                        "type": "NoonDoseWrapper",
                                        "doseQuantity": 6,
                                        "isAccordingToNeed": false
                                    },
                                    {
                                        "type": "EveningDoseWrapper",
                                        "doseQuantity": 7,
                                        "isAccordingToNeed": false
                                    },
                                    {
                                        "type": "MorningDoseWrapper",
                                        "doseQuantity": 8,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("8 tabletter morgen, 6 tabletter middag, 7 tabletter aften, 5 tabletter nat, 4 tabletter kl. 21:01, 1 tablet kl. 3:01, 3 tabletter kl. 15:01 og 2 tabletter kl. 9:01");
    });

    it("daily PRN plain dosage (variant 1)", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "structures": [
                    {
                        "iterationInterval": 1,
                        "startDate": "2018-12-04",
                        "days": [
                            {
                                "dayNumber": 1,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": true
                                    },
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": true
                                    },
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": true
                                    },
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": true
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("2 tabletter efter behov højst 4 gange dagligt");
    });

    it("daily part-of-day dosage (variant 3)", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "structures": [
                    {
                        "iterationInterval": 1,
                        "startDate": "2018-12-04",
                        "days": [
                            {
                                "dayNumber": 1,
                                "allDoses": [
                                    {
                                        "type": "MorningDoseWrapper",
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("2 tabletter morgen");
    });

    it("non-repeating part-of-day dosage (variant 1)", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "structures": [
                    {
                        "iterationInterval": 0,
                        "startDate": "2018-12-04",
                        "endDate": "2018-12-04",
                        "days": [
                            {
                                "dayNumber": 2,
                                "allDoses": [
                                    {
                                        "type": "MorningDoseWrapper",
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("2 tabletter morgen");
    });

    it("daily part-of-day dosage (variant 4)", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "structures": [
                    {
                        "iterationInterval": 1,
                        "startDate": "2018-12-04",
                        "endDate": "2018-12-04",
                        "days": [
                            {
                                "dayNumber": 2,
                                "allDoses": [
                                    {
                                        "type": "MorningDoseWrapper",
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": false
                                    },
                                    {
                                        "type": "EveningDoseWrapper",
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": false
                                    },
                                    {
                                        "type": "NightDoseWrapper",
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("2 tabletter morgen, aften og nat");
    });

    it("non-repeating part-of-day dosage (variant 2)", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "structures": [
                    {
                        "iterationInterval": 0,
                        "startDate": "2020-08-27",
                        "endDate": "2020-09-02",
                        "days": [
                            {
                                "dayNumber": 1,
                                "allDoses": [
                                    {
                                        "type": "MorningDoseWrapper",
                                        "doseQuantity": 3,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("3 tabletter morgen dag 1");
    });

    it("non-repeating part-of-day dosage (variant 3)", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "structures": [
                    {
                        "iterationInterval": 0,
                        "supplText": "tages med rigeligt vand",
                        "startDate": "2018-12-04",
                        "days": [
                            {
                                "dayNumber": 1,
                                "allDoses": [
                                    {
                                        "type": "MorningDoseWrapper",
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": false
                                    },
                                    {
                                        "type": "EveningDoseWrapper",
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": false
                                    },
                                    {
                                        "type": "NightDoseWrapper",
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("2 tabletter morgen, aften og nat dag 1. Instruks: Tages med rigeligt vand");
    });

    it("every 4 days part-of-day dosage across multiple days", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "structures": [
                    {
                        "iterationInterval": 4,
                        "startDate": "2018-12-04",
                        "days": [
                            {
                                "dayNumber": 1,
                                "allDoses": [
                                    {
                                        "type": "MorningDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            },
                            {
                                "dayNumber": 2,
                                "allDoses": [
                                    {
                                        "type": "MorningDoseWrapper",
                                        "doseQuantity": 0.5,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            },
                            {
                                "dayNumber": 3,
                                "allDoses": [
                                    {
                                        "type": "MorningDoseWrapper",
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            },
                            {
                                "dayNumber": 4,
                                "allDoses": [
                                    {
                                        "type": "MorningDoseWrapper",
                                        "doseQuantity": 1.5,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("1 tablet morgen dag 1, 0.5 tabletter morgen dag 2, 2 tabletter morgen dag 3 og 1.5 tabletter morgen dag 4, hver 4. dag");
    });

    it("non-repeating part-of-day dosage across multiple days (variant 1)", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "structures": [
                    {
                        "iterationInterval": 0,
                        "startDate": "2019-04-18",
                        "endDate": "2019-04-23",
                        "days": [
                            {
                                "dayNumber": 1,
                                "allDoses": [
                                    {
                                        "type": "MorningDoseWrapper",
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": false
                                    },
                                    {
                                        "type": "NoonDoseWrapper",
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": false
                                    },
                                    {
                                        "type": "EveningDoseWrapper",
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            },
                            {
                                "dayNumber": 2,
                                "allDoses": [
                                    {
                                        "type": "MorningDoseWrapper",
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": false
                                    },
                                    {
                                        "type": "NoonDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": false
                                    },
                                    {
                                        "type": "EveningDoseWrapper",
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            },
                            {
                                "dayNumber": 3,
                                "allDoses": [
                                    {
                                        "type": "MorningDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": false
                                    },
                                    {
                                        "type": "NoonDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": false
                                    },
                                    {
                                        "type": "EveningDoseWrapper",
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            },
                            {
                                "dayNumber": 4,
                                "allDoses": [
                                    {
                                        "type": "MorningDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": false
                                    },
                                    {
                                        "type": "EveningDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            },
                            {
                                "dayNumber": 5,
                                "allDoses": [
                                    {
                                        "type": "MorningDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": false
                                    },
                                    {
                                        "type": "EveningDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            },
                            {
                                "dayNumber": 6,
                                "allDoses": [
                                    {
                                        "type": "EveningDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("2 tabletter morgen, middag og aften dag 1, 2 tabletter morgen, 1 tablet middag og 2 tabletter aften dag 2, 1 tablet morgen, 1 tablet middag og 2 tabletter aften dag 3, 1 tablet morgen og aften dag 4, 1 tablet morgen og aften dag 5 og 1 tablet aften dag 6");
    });

    it("non-repeating PRN part-of-day dosage", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "structures": [
                    {
                        "iterationInterval": 0,
                        "startDate": "2019-04-18",
                        "endDate": "2019-04-23",
                        "days": [
                            {
                                "dayNumber": 2,
                                "allDoses": [
                                    {
                                        "type": "EveningDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": true
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("1 tablet efter behov aften dag 2");
    });

    it("daily PRN part-of-day dosage (variant 1)", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "structures": [
                    {
                        "iterationInterval": 1,
                        "startDate": "2019-04-18",
                        "endDate": "2019-04-23",
                        "days": [
                            {
                                "dayNumber": 0,
                                "allDoses": [
                                    {
                                        "type": "EveningDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": true
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("1 tablet efter behov aften");
    });

    it("non-repeating plain dosage across multiple days (variant 1)", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "endDate": "2020-11-01",
                "structures": [
                    {
                        "iterationInterval": 0,
                        "startDate": "2020-10-27",
                        "endDate": "2020-11-01",
                        "days": [
                            {
                                "dayNumber": 1,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            },
                            {
                                "dayNumber": 3,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            },
                            {
                                "dayNumber": 5,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 3,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("1 tablet dag 1, 2 tabletter dag 3 og 3 tabletter dag 5");
    });

    it("non-repeating plain dosage across multiple days (variant 2)", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "endDate": "2020-11-01",
                "structures": [
                    {
                        "iterationInterval": 0,
                        "startDate": "2020-10-27",
                        "endDate": "2020-11-01",
                        "days": [
                            {
                                "dayNumber": 1,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 0,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            },
                            {
                                "dayNumber": 3,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 0,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            },
                            {
                                "dayNumber": 5,
                                "allDoses": []
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("0 tabletter dag 1 og 0 tabletter dag 3");
    });

    it("non-repeating plain dosage across multiple days (variant 3)", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "startDate": "2020-10-27",
                "endDate": "2020-11-02",
                "structures": [
                    {
                        "iterationInterval": 0,
                        "startDate": "2020-10-27",
                        "endDate": "2020-11-01",
                        "days": [
                            {
                                "dayNumber": 1,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            },
                            {
                                "dayNumber": 3,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            },
                            {
                                "dayNumber": 5,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 3,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("1 tablet dag 1, 2 tabletter dag 3 og 3 tabletter dag 5");
    });

    it("non-repeating plain dosage across multiple days (variant 4)", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "startDate": "2020-10-27",
                "structures": [
                    {
                        "iterationInterval": 0,
                        "startDate": "2020-10-27",
                        "endDate": "2020-11-01",
                        "days": [
                            {
                                "dayNumber": 1,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            },
                            {
                                "dayNumber": 3,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            },
                            {
                                "dayNumber": 5,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 3,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("1 tablet dag 1, 2 tabletter dag 3 og 3 tabletter dag 5");
    });

    it("non-repeating plain dosage across multiple days (variant 5)", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "startDate": "2020-10-27",
                "endDate": "2020-11-01",
                "structures": [
                    {
                        "iterationInterval": 0,
                        "startDate": "2020-10-27",
                        "endDate": "2020-11-01",
                        "days": [
                            {
                                "dayNumber": 1,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            },
                            {
                                "dayNumber": 3,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            },
                            {
                                "dayNumber": 5,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 3,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("1 tablet dag 1, 2 tabletter dag 3 og 3 tabletter dag 5");
    });

    it("daily PRN part-of-day dosage (variant 2)", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "structures": [
                    {
                        "iterationInterval": 1,
                        "startDate": "2019-04-18",
                        "endDate": "2019-04-23",
                        "days": [
                            {
                                "dayNumber": 1,
                                "allDoses": [
                                    {
                                        "type": "MorningDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": true
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("1 tablet efter behov morgen");
    });

    it("non-repeating plain dosage across multiple days (variant 6)", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "endDate": "2020-11-30",
                "structures": [
                    {
                        "iterationInterval": 0,
                        "startDate": "2020-10-27",
                        "endDate": "2020-11-30",
                        "days": [
                            {
                                "dayNumber": 1,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            },
                            {
                                "dayNumber": 3,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            },
                            {
                                "dayNumber": 5,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 3,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("1 tablet dag 1, 2 tabletter dag 3 og 3 tabletter dag 5");
    });

    it("non-repeating plain dosage across multiple days (variant 7)", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "structures": [
                    {
                        "iterationInterval": 0,
                        "startDate": "2020-10-27",
                        "endDate": "2020-11-30",
                        "days": [
                            {
                                "dayNumber": 1,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            },
                            {
                                "dayNumber": 3,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            },
                            {
                                "dayNumber": 5,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 3,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("1 tablet dag 1, 2 tabletter dag 3 og 3 tabletter dag 5");
    });

    it("non-repeating plain dosage (variant 1)", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "endDate": "2021-11-01",
                "structures": [
                    {
                        "iterationInterval": 0,
                        "startDate": "2021-10-25",
                        "endDate": "2021-11-01",
                        "days": [
                            {
                                "dayNumber": 1,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("1 tablet dag 1");
    });

    it("non-repeating plain dosage (variant 2)", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "startDate": "2021-10-18",
                "structures": [
                    {
                        "iterationInterval": 0,
                        "startDate": "2021-10-25",
                        "endDate": "2021-11-05",
                        "days": [
                            {
                                "dayNumber": 1,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("1 tablet dag 1");
    });

    it("non-repeating plain dosage across multiple days (variant 8)", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "structures": [
                    {
                        "iterationInterval": 0,
                        "startDate": "2021-10-25",
                        "endDate": "2021-11-06",
                        "days": [
                            {
                                "dayNumber": 1,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            },
                            {
                                "dayNumber": 2,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("1 tablet dag 1 og 2 tabletter dag 2");
    });

    it("every 2 weeks part-of-day dosage across multiple days", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "structures": [
                    {
                        "iterationInterval": 14,
                        "startDate": "2019-04-18",
                        "endDate": "2019-04-23",
                        "days": [
                            {
                                "dayNumber": 1,
                                "allDoses": [
                                    {
                                        "type": "MorningDoseWrapper",
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": false
                                    },
                                    {
                                        "type": "NoonDoseWrapper",
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": false
                                    },
                                    {
                                        "type": "EveningDoseWrapper",
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            },
                            {
                                "dayNumber": 2,
                                "allDoses": [
                                    {
                                        "type": "MorningDoseWrapper",
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": false
                                    },
                                    {
                                        "type": "NoonDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": false
                                    },
                                    {
                                        "type": "EveningDoseWrapper",
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            },
                            {
                                "dayNumber": 3,
                                "allDoses": [
                                    {
                                        "type": "MorningDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": false
                                    },
                                    {
                                        "type": "NoonDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": false
                                    },
                                    {
                                        "type": "EveningDoseWrapper",
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            },
                            {
                                "dayNumber": 4,
                                "allDoses": [
                                    {
                                        "type": "MorningDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": false
                                    },
                                    {
                                        "type": "EveningDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            },
                            {
                                "dayNumber": 5,
                                "allDoses": [
                                    {
                                        "type": "MorningDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": false
                                    },
                                    {
                                        "type": "EveningDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            },
                            {
                                "dayNumber": 6,
                                "allDoses": [
                                    {
                                        "type": "EveningDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("1 tablet morgen og aften mandag, 1 tablet aften tirsdag, 2 tabletter morgen, middag og aften torsdag, 2 tabletter morgen, 1 tablet middag og 2 tabletter aften fredag, 1 tablet morgen, 1 tablet middag og 2 tabletter aften lørdag og 1 tablet morgen og aften søndag");
    });

    it("multi-period dosage: every 2 days part-of-day dosage across multiple days; then every 2 days part-of-day dosage across multiple days", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "structures": [
                    {
                        "iterationInterval": 2,
                        "startDate": "2020-01-22",
                        "endDate": "2020-01-26",
                        "days": [
                            {
                                "dayNumber": 1,
                                "allDoses": [
                                    {
                                        "type": "MorningDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            },
                            {
                                "dayNumber": 2,
                                "allDoses": [
                                    {
                                        "type": "MorningDoseWrapper",
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        "iterationInterval": 2,
                        "startDate": "2020-01-27",
                        "days": [
                            {
                                "dayNumber": 1,
                                "allDoses": [
                                    {
                                        "type": "MorningDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            },
                            {
                                "dayNumber": 2,
                                "allDoses": [
                                    {
                                        "type": "MorningDoseWrapper",
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("1 tablet morgen dag 1 og 2 tabletter morgen dag 2, hver 2. dag i 5 dage, herefter 1 tablet morgen dag 1 og 2 tabletter morgen dag 2, hver 2. dag");
    });

    it("multi-period dosage: every 2 days PRN part-of-day dosage across multiple days; then every 2 days part-of-day dosage across multiple days", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "structures": [
                    {
                        "iterationInterval": 2,
                        "startDate": "2020-01-23",
                        "days": [
                            {
                                "dayNumber": 1,
                                "allDoses": [
                                    {
                                        "type": "MorningDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": true
                                    }
                                ]
                            },
                            {
                                "dayNumber": 2,
                                "allDoses": [
                                    {
                                        "type": "MorningDoseWrapper",
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": true
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        "iterationInterval": 2,
                        "startDate": "2020-01-23",
                        "endDate": "2020-01-26",
                        "days": [
                            {
                                "dayNumber": 1,
                                "allDoses": [
                                    {
                                        "type": "MorningDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            },
                            {
                                "dayNumber": 2,
                                "allDoses": [
                                    {
                                        "type": "MorningDoseWrapper",
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("1 tablet efter behov morgen dag 1 og 2 tabletter efter behov morgen dag 2, hver 2. dag, herefter 1 tablet morgen dag 1 og 2 tabletter morgen dag 2, hver 2. dag");
    });

    it("multi-period dosage: every 3 days plain dosage; then every 4 days plain dosage", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "plaster",
                    "unitPlural": "plastre"
                },
                "structures": [
                    {
                        "iterationInterval": 3,
                        "startDate": "2020-06-30",
                        "endDate": "2020-07-29",
                        "days": [
                            {
                                "dayNumber": 1,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        "iterationInterval": 4,
                        "startDate": "2020-07-30",
                        "days": [
                            {
                                "dayNumber": 1,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("1 plaster hver 3. dag i 30 dage, herefter 1 plaster hver 4. dag");
    });

    it("multi-period dosage: non-repeating plain dosage across multiple days; then weekly plain dosage across multiple days (variant 1)", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "structures": [
                    {
                        "iterationInterval": 0,
                        "startDate": "2020-10-27",
                        "endDate": "2020-11-01",
                        "days": [
                            {
                                "dayNumber": 1,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            },
                            {
                                "dayNumber": 3,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            },
                            {
                                "dayNumber": 5,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 3,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        "iterationInterval": 7,
                        "startDate": "2020-11-02",
                        "endDate": "2020-12-09",
                        "days": [
                            {
                                "dayNumber": 2,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            },
                            {
                                "dayNumber": 5,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 4,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("1 tablet dag 1, 2 tabletter dag 3 og 3 tabletter dag 5 i 6 dage, herefter 2 tabletter tirsdag og 4 tabletter fredag, hver uge");
    });

    it("non-repeating empty dosage period (variant 1)", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "structures": [
                    {
                        "iterationInterval": 0,
                        "startDate": "2018-12-04",
                        "endDate": "2018-12-10",
                        "days": []
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("ingen dosering");
    });

    it("multi-period dosage: every 2 days part-of-day dosage; then daily part-of-day dosage; then daily empty dosage period", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "structures": [
                    {
                        "iterationInterval": 2,
                        "startDate": "2019-11-15",
                        "endDate": "2020-05-27",
                        "days": [
                            {
                                "dayNumber": 1,
                                "allDoses": [
                                    {
                                        "type": "MorningDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        "iterationInterval": 1,
                        "startDate": "2020-06-01",
                        "endDate": "2020-07-22",
                        "days": [
                            {
                                "dayNumber": 1,
                                "allDoses": [
                                    {
                                        "type": "MorningDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        "iterationInterval": 1,
                        "startDate": "2020-05-28",
                        "endDate": "2020-05-31",
                        "days": []
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("1 tablet morgen hver 2. dag i 195 dage, herefter 1 tablet morgen i 52 dage, herefter ingen dosering");
    });

    it("non-repeating empty dosage period (variant 2)", () => {
        const dosage: Dosage = {
            "freeText": {
                "startDate": "2018-12-04",
                "text": "1,5 tabl om morgenen"
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("1,5 tabl om morgenen");
    });

    it("every 2 weeks part-of-day dosage", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "structures": [
                    {
                        "iterationInterval": 14,
                        "startDate": "2020-01-22",
                        "days": [
                            {
                                "dayNumber": 2,
                                "allDoses": [
                                    {
                                        "type": "MorningDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("1 tablet morgen hver 2. torsdag");
    });

    it("every 3 weeks part-of-day dosage", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "structures": [
                    {
                        "iterationInterval": 21,
                        "startDate": "2020-01-22",
                        "days": [
                            {
                                "dayNumber": 2,
                                "allDoses": [
                                    {
                                        "type": "MorningDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("1 tablet morgen hver 3. torsdag");
    });

    it("every 3 weeks PRN part-of-day dosage", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "structures": [
                    {
                        "iterationInterval": 21,
                        "startDate": "2020-01-22",
                        "days": [
                            {
                                "dayNumber": 2,
                                "allDoses": [
                                    {
                                        "type": "MorningDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": true
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("1 tablet efter behov morgen hver 3. torsdag");
    });

    it("every 3 days part-of-day dosage", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "structures": [
                    {
                        "iterationInterval": 3,
                        "startDate": "2018-12-04",
                        "days": [
                            {
                                "dayNumber": 1,
                                "allDoses": [
                                    {
                                        "type": "MorningDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("1 tablet morgen hver 3. dag");
    });

    it("every 4 days PRN plain dosage (variant 1)", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "structures": [
                    {
                        "iterationInterval": 4,
                        "startDate": "2018-12-04",
                        "days": [
                            {
                                "dayNumber": 1,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": true
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("1 tablet efter behov hver 4. dag");
    });

    it("every 4 days PRN plain dosage (variant 2)", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "structures": [
                    {
                        "iterationInterval": 4,
                        "startDate": "2018-12-04",
                        "days": [
                            {
                                "dayNumber": 1,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": true
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("2 tabletter efter behov hver 4. dag");
    });

    it("non-repeating PRN plain dosage (variant 1)", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "structures": [
                    {
                        "iterationInterval": 0,
                        "startDate": "2019-04-18",
                        "endDate": "2019-04-23",
                        "days": [
                            {
                                "dayNumber": 0,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": true
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("1 tablet efter behov dag 0");
    });

    it("non-repeating PRN plain dosage (variant 2)", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "structures": [
                    {
                        "iterationInterval": 0,
                        "startDate": "2019-04-18",
                        "endDate": "2019-04-23",
                        "days": [
                            {
                                "dayNumber": 1,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": true
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("1 tablet efter behov dag 1");
    });

    it("non-repeating PRN plain dosage (variant 3)", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "structures": [
                    {
                        "iterationInterval": 0,
                        "startDate": "2019-04-18",
                        "endDate": "2019-04-23",
                        "days": [
                            {
                                "dayNumber": 1,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": true
                                    },
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": true
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("1 tablet efter behov højst 2 gange dag 1");
    });

    it("daily PRN plain dosage (variant 2)", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "structures": [
                    {
                        "iterationInterval": 1,
                        "startDate": "2019-04-18",
                        "endDate": "2019-04-23",
                        "days": [
                            {
                                "dayNumber": 0,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": true
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("1 tablet efter behov dagligt");
    });

    it("daily PRN plain dosage (variant 3)", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "structures": [
                    {
                        "iterationInterval": 1,
                        "startDate": "2019-04-18",
                        "endDate": "2019-04-23",
                        "days": [
                            {
                                "dayNumber": 1,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": true
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("1 tablet efter behov dagligt");
    });

    it("daily PRN plain dosage (variant 4)", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "structures": [
                    {
                        "iterationInterval": 1,
                        "startDate": "2019-04-18",
                        "endDate": "2019-04-23",
                        "days": [
                            {
                                "dayNumber": 1,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": true
                                    },
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": true
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("1 tablet efter behov højst 2 gange dagligt");
    });

    it("non-repeating PRN timed dosage", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "structures": [
                    {
                        "iterationInterval": 0,
                        "startDate": "2019-04-18",
                        "days": [
                            {
                                "dayNumber": 1,
                                "allDoses": [
                                    {
                                        "type": "TimedDoseWrapper",
                                        "time": {
                                            "hour": 10,
                                            "minute": 0,
                                            "second": 0
                                        },
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": true
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("1 tablet efter behov kl. 10:00 dag 1");
    });

    it("every 2 days part-of-day dosage", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "structures": [
                    {
                        "iterationInterval": 2,
                        "startDate": "2018-12-04",
                        "days": [
                            {
                                "dayNumber": 1,
                                "allDoses": [
                                    {
                                        "type": "MorningDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("1 tablet morgen hver 2. dag");
    });

    it("every 2 days plain dosage", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "structures": [
                    {
                        "iterationInterval": 2,
                        "startDate": "2018-12-04",
                        "days": [
                            {
                                "dayNumber": 1,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("1 tablet hver 2. dag");
    });

    it("every 2 days PRN part-of-day dosage", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "structures": [
                    {
                        "iterationInterval": 2,
                        "startDate": "2018-12-04",
                        "days": [
                            {
                                "dayNumber": 1,
                                "allDoses": [
                                    {
                                        "type": "NoonDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": true
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("1 tablet efter behov middag hver 2. dag");
    });

    it("every 2 days timed dosage", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "ml",
                    "unitPlural": "ml"
                },
                "structures": [
                    {
                        "iterationInterval": 2,
                        "startDate": "2018-12-04",
                        "days": [
                            {
                                "dayNumber": 1,
                                "allDoses": [
                                    {
                                        "type": "TimedDoseWrapper",
                                        "time": {
                                            "hour": 8,
                                            "minute": 0,
                                            "second": 0
                                        },
                                        "doseQuantity": 5,
                                        "isAccordingToNeed": false
                                    },
                                    {
                                        "type": "TimedDoseWrapper",
                                        "time": {
                                            "hour": 12,
                                            "minute": 0,
                                            "second": 0
                                        },
                                        "doseQuantity": 10,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("5 ml kl. 8:00 og 10 ml kl. 12:00 hver 2. dag");
    });

    it("every 2 days part-of-day dosage across multiple days", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "structures": [
                    {
                        "iterationInterval": 2,
                        "startDate": "2020-01-22",
                        "endDate": "2020-01-26",
                        "days": [
                            {
                                "dayNumber": 1,
                                "allDoses": [
                                    {
                                        "type": "MorningDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            },
                            {
                                "dayNumber": 2,
                                "allDoses": [
                                    {
                                        "type": "MorningDoseWrapper",
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("1 tablet morgen dag 1 og 2 tabletter morgen dag 2, hver 2. dag");
    });

    it("every 2 days PRN part-of-day dosage across multiple days", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "structures": [
                    {
                        "iterationInterval": 2,
                        "startDate": "2020-01-22",
                        "endDate": "2020-01-26",
                        "days": [
                            {
                                "dayNumber": 1,
                                "allDoses": [
                                    {
                                        "type": "MorningDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": true
                                    }
                                ]
                            },
                            {
                                "dayNumber": 2,
                                "allDoses": [
                                    {
                                        "type": "MorningDoseWrapper",
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": true
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("1 tablet efter behov morgen dag 1 og 2 tabletter efter behov morgen dag 2, hver 2. dag");
    });

    it("weekly part-of-day dosage across multiple days (variant 1)", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "structures": [
                    {
                        "iterationInterval": 7,
                        "startDate": "2020-01-22",
                        "days": [
                            {
                                "dayNumber": 2,
                                "allDoses": [
                                    {
                                        "type": "MorningDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            },
                            {
                                "dayNumber": 6,
                                "allDoses": [
                                    {
                                        "type": "MorningDoseWrapper",
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("2 tabletter morgen mandag og 1 tablet morgen torsdag, hver uge");
    });

    it("weekly part-of-day dosage across multiple days (variant 2)", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "structures": [
                    {
                        "iterationInterval": 7,
                        "startDate": "2020-01-22",
                        "endDate": "2020-01-25",
                        "days": [
                            {
                                "dayNumber": 2,
                                "allDoses": [
                                    {
                                        "type": "MorningDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            },
                            {
                                "dayNumber": 6,
                                "allDoses": [
                                    {
                                        "type": "MorningDoseWrapper",
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("2 tabletter morgen mandag og 1 tablet morgen torsdag");
    });

    it("weekly part-of-day dosage across multiple days (variant 3)", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "structures": [
                    {
                        "iterationInterval": 7,
                        "startDate": "2020-01-22",
                        "days": [
                            {
                                "dayNumber": 2,
                                "allDoses": [
                                    {
                                        "type": "MorningDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": false
                                    },
                                    {
                                        "type": "EveningDoseWrapper",
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            },
                            {
                                "dayNumber": 6,
                                "allDoses": [
                                    {
                                        "type": "MorningDoseWrapper",
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("2 tabletter morgen mandag og 1 tablet morgen og 2 tabletter aften torsdag, hver uge");
    });

    it("weekly plain dosage across multiple days (variant 1)", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "structures": [
                    {
                        "iterationInterval": 7,
                        "startDate": "2020-01-22",
                        "days": [
                            {
                                "dayNumber": 2,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            },
                            {
                                "dayNumber": 6,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("2 tabletter mandag og 1 tablet torsdag, hver uge");
    });

    it("weekly plain dosage across multiple days (variant 2)", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "structures": [
                    {
                        "iterationInterval": 7,
                        "startDate": "2020-01-22",
                        "days": [
                            {
                                "dayNumber": 2,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": false
                                    },
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            },
                            {
                                "dayNumber": 6,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("2 tabletter mandag og 1 tablet 2 gange torsdag, hver uge");
    });

    it("weekly PRN plain dosage across multiple days", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "structures": [
                    {
                        "iterationInterval": 7,
                        "startDate": "2020-01-22",
                        "days": [
                            {
                                "dayNumber": 2,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": true
                                    }
                                ]
                            },
                            {
                                "dayNumber": 6,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": true
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("2 tabletter efter behov mandag og 1 tablet efter behov torsdag, hver uge");
    });

    it("weekly PRN part-of-day dosage across multiple days", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "structures": [
                    {
                        "iterationInterval": 7,
                        "startDate": "2020-01-22",
                        "days": [
                            {
                                "dayNumber": 2,
                                "allDoses": [
                                    {
                                        "type": "MorningDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": true
                                    }
                                ]
                            },
                            {
                                "dayNumber": 6,
                                "allDoses": [
                                    {
                                        "type": "MorningDoseWrapper",
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": true
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("2 tabletter efter behov morgen mandag og 1 tablet efter behov morgen torsdag, hver uge");
    });

    it("weekly plain dosage across multiple days (variant 3)", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "structures": [
                    {
                        "iterationInterval": 7,
                        "startDate": "2021-01-22",
                        "endDate": "2021-03-01",
                        "days": [
                            {
                                "dayNumber": 2,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            },
                            {
                                "dayNumber": 6,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("2 tabletter onsdag og 1 tablet lørdag, hver uge");
    });

    it("weekly plain dosage across multiple days (variant 4)", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "structures": [
                    {
                        "iterationInterval": 7,
                        "startDate": "2021-01-22",
                        "endDate": "2021-01-25",
                        "days": [
                            {
                                "dayNumber": 2,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            },
                            {
                                "dayNumber": 6,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("2 tabletter onsdag og 1 tablet lørdag");
    });

    it("weekly plain dosage across multiple days (variant 5)", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "structures": [
                    {
                        "iterationInterval": 7,
                        "startDate": "2021-01-22",
                        "endDate": "2021-01-22",
                        "days": [
                            {
                                "dayNumber": 2,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            },
                            {
                                "dayNumber": 6,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("2 tabletter onsdag og 1 tablet lørdag");
    });

    it("weekly plain dosage across multiple days (variant 6)", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "structures": [
                    {
                        "iterationInterval": 7,
                        "startDate": "2021-01-22",
                        "endDate": "2021-03-01",
                        "days": [
                            {
                                "dayNumber": 2,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            },
                            {
                                "dayNumber": 6,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("2 tabletter onsdag og 1 tablet lørdag, hver uge");
    });

    it("weekly plain dosage across multiple days (variant 7)", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "structures": [
                    {
                        "iterationInterval": 7,
                        "startDate": "2021-01-22",
                        "endDate": "2021-03-01",
                        "days": [
                            {
                                "dayNumber": 2,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            },
                            {
                                "dayNumber": 6,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("2 tabletter onsdag og 1 tablet lørdag, hver uge");
    });

    it("multi-period dosage: non-repeating plain dosage across multiple days; then weekly plain dosage across multiple days (variant 2)", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "startDate": "2020-01-22",
                "endDate": "2020-04-01",
                "structures": [
                    {
                        "iterationInterval": 0,
                        "startDate": "2020-01-22",
                        "endDate": "2020-01-24",
                        "days": [
                            {
                                "dayNumber": 1,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            },
                            {
                                "dayNumber": 3,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        "iterationInterval": 7,
                        "startDate": "2020-01-25",
                        "days": [
                            {
                                "dayNumber": 2,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            },
                            {
                                "dayNumber": 6,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("1 tablet dag 1 og 2 tabletter dag 3 i 3 dage, herefter 2 tabletter torsdag og 1 tablet søndag, hver uge");
    });

    it("weekly plain dosage across multiple days (variant 8)", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "structures": [
                    {
                        "iterationInterval": 7,
                        "startDate": "2020-01-22",
                        "endDate": "2020-03-01",
                        "days": [
                            {
                                "dayNumber": 2,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            },
                            {
                                "dayNumber": 6,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("2 tabletter mandag og 1 tablet torsdag, hver uge");
    });

    it("weekly plain dosage across multiple days (variant 9)", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "structures": [
                    {
                        "iterationInterval": 7,
                        "supplText": "Bemærkninger til ugeskema",
                        "startDate": "2020-01-22",
                        "endDate": "2020-03-01",
                        "days": [
                            {
                                "dayNumber": 2,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            },
                            {
                                "dayNumber": 6,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("2 tabletter mandag og 1 tablet torsdag, hver uge. Instruks: Bemærkninger til ugeskema");
    });

    it("multi-period dosage: non-repeating plain dosage across multiple days; then weekly plain dosage across multiple days (variant 3)", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "tablet",
                    "unitPlural": "tabletter"
                },
                "startDate": "2020-01-22",
                "endDate": "2020-04-01",
                "structures": [
                    {
                        "iterationInterval": 0,
                        "startDate": "2020-01-22",
                        "endDate": "2020-01-24",
                        "days": [
                            {
                                "dayNumber": 1,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            },
                            {
                                "dayNumber": 3,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        "iterationInterval": 7,
                        "startDate": "2020-01-25",
                        "days": [
                            {
                                "dayNumber": 2,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 1,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            },
                            {
                                "dayNumber": 6,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 2,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("1 tablet dag 1 og 2 tabletter dag 3 i 3 dage, herefter 2 tabletter torsdag og 1 tablet søndag, hver uge");
    });

    it("weekly plain dosage across multiple days (variant 10)", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unit": "mg"
                },
                "startDate": "2020-01-22",
                "endDate": "2020-04-01",
                "structures": [
                    {
                        "iterationInterval": 7,
                        "startDate": "2020-01-22",
                        "endDate": "2020-01-24",
                        "days": [
                            {
                                "dayNumber": 1,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 15,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            },
                            {
                                "dayNumber": 2,
                                "allDoses": [
                                    {
                                        "type": "PlainDoseWrapper",
                                        "doseQuantity": 15,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            },
                            {
                                "dayNumber": 3,
                                "allDoses": []
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("15 mg onsdag og 15 mg torsdag");
    });

    it("non-repeating part-of-day dosage across multiple days (variant 2)", () => {
        const dosage: Dosage = {
            "structures": {
                "unitOrUnits": {
                    "unitSingular": "ml",
                    "unitPlural": "ml"
                },
                "structures": [
                    {
                        "iterationInterval": 0,
                        "startDate": "2019-04-13",
                        "endDate": "2019-04-15",
                        "days": [
                            {
                                "dayNumber": 1,
                                "allDoses": [
                                    {
                                        "type": "NoonDoseWrapper",
                                        "doseQuantity": 2.5,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            },
                            {
                                "dayNumber": 3,
                                "allDoses": [
                                    {
                                        "type": "NoonDoseWrapper",
                                        "doseQuantity": 2.5,
                                        "isAccordingToNeed": false
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("2.5 ml middag dag 1 og 2.5 ml middag dag 3");
    });
});
