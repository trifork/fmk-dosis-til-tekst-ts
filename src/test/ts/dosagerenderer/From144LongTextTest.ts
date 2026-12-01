import { expect } from "chai";
import { Dosage } from "../../../main/ts/dto/Dosage";
import { DefaultDosageRendererFactory } from "../../../main/ts/dosagerenderer/DefaultDosageRendererFactory";
import { OldToNewDosageConverter } from "../../../main/ts/helpers/OldToNewDosageConverter";

describe("FMK 1.4.4 long text examples", () => {
    const renderer = new DefaultDosageRendererFactory().getDosageRenderer({ oneLine: false });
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 04-12-2018 i 47 dage:\n1 tablet nat");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 04-12-2018 i 47 dage:\n2 tabletter morgen, 1 tablet middag, 2 tabletter aften og 1 tablet nat");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 04-12-2018:\n1 tablet kl. 8:00 og 2 tabletter kl. 12:30");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 04-12-2018:\n1 tablet morgen og 2 tabletter kl. 12:30");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 04-12-2018:\n1 tablet morgen og 2 tabletter kl. 3:01");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 04-12-2018:\n8 tabletter morgen, 6 tabletter middag, 7 tabletter aften, 5 tabletter nat, 4 tabletter kl. 21:01, 1 tablet kl. 3:01, 3 tabletter kl. 15:01 og 2 tabletter kl. 9:01");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 04-12-2018:\n2 tabletter efter behov højst 4 gange dagligt");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 04-12-2018:\n2 tabletter morgen");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 04-12-2018 i 1 dag:\n2 tabletter morgen");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 04-12-2018 i 1 dag:\n2 tabletter morgen, aften og nat");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 27-08-2020 i 7 dage:\nDag 1: 3 tabletter morgen");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 04-12-2018:\nDag 1: 2 tabletter morgen, aften og nat. Instruks: Tages med rigeligt vand");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 04-12-2018 - gentages hver 4. dag:\nDag 1: 1 tablet morgen\nDag 2: 0.5 tabletter morgen\nDag 3: 2 tabletter morgen\nDag 4: 1.5 tabletter morgen");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 18-04-2019 i 6 dage:\nDag 1: 2 tabletter morgen, middag og aften\nDag 2: 2 tabletter morgen, 1 tablet middag og 2 tabletter aften\nDag 3: 1 tablet morgen, 1 tablet middag og 2 tabletter aften\nDag 4: 1 tablet morgen og aften\nDag 5: 1 tablet morgen og aften\nDag 6: 1 tablet aften");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 18-04-2019 i 6 dage:\nDag 2: 1 tablet efter behov aften");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 18-04-2019 i 6 dage:\n1 tablet efter behov aften");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 27-10-2020 i 6 dage:\nDag 1: 1 tablet\nDag 3: 2 tabletter\nDag 5: 3 tabletter");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 27-10-2020 i 6 dage:\nDag 1: 0 tabletter\nDag 3: 0 tabletter");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 27-10-2020 i 6 dage:\nDag 1: 1 tablet\nDag 3: 2 tabletter\nDag 5: 3 tabletter");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 27-10-2020 i 6 dage:\nDag 1: 1 tablet\nDag 3: 2 tabletter\nDag 5: 3 tabletter");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 27-10-2020 i 6 dage:\nDag 1: 1 tablet\nDag 3: 2 tabletter\nDag 5: 3 tabletter");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 18-04-2019 i 6 dage:\n1 tablet efter behov morgen");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 27-10-2020 i 35 dage:\nDag 1: 1 tablet\nDag 3: 2 tabletter\nDag 5: 3 tabletter");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 27-10-2020 i 35 dage:\nDag 1: 1 tablet\nDag 3: 2 tabletter\nDag 5: 3 tabletter");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 25-10-2021 i 8 dage:\nDag 1: 1 tablet");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 25-10-2021 i 12 dage:\nDag 1: 1 tablet");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 25-10-2021 i 13 dage:\nDag 1: 1 tablet\nDag 2: 2 tabletter");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 18-04-2019 i 6 dage:\nMandag: 1 tablet morgen og aften\nTirsdag: 1 tablet aften\nTorsdag: 2 tabletter morgen, middag og aften\nFredag: 2 tabletter morgen, 1 tablet middag og 2 tabletter aften\nLørdag: 1 tablet morgen, 1 tablet middag og 2 tabletter aften\nSøndag: 1 tablet morgen og aften");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 22-01-2020 i 5 dage - gentages hver 2. dag:\nDag 1: 1 tablet morgen\nDag 2: 2 tabletter morgen\n\nDosering herefter - gentages hver 2. dag:\nDag 1: 1 tablet morgen\nDag 2: 2 tabletter morgen");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 23-01-2020 - gentages hver 2. dag:\nDag 1: 1 tablet efter behov morgen\nDag 2: 2 tabletter efter behov morgen\n\nDosering i 4 dage - gentages hver 2. dag:\nDag 1: 1 tablet morgen\nDag 2: 2 tabletter morgen");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 30-06-2020 i 30 dage:\n1 plaster hver 3. dag\n\nDosering herefter:\n1 plaster hver 4. dag");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 27-10-2020 i 6 dage:\nDag 1: 1 tablet\nDag 3: 2 tabletter\nDag 5: 3 tabletter\n\nDosering i 38 dage:\nTirsdag: 2 tabletter\nFredag: 4 tabletter");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering i 7 dage:\ningen dosering");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 15-11-2019 i 195 dage:\n1 tablet morgen hver 2. dag\n\nDosering i 52 dage:\n1 tablet morgen\n\nDosering fra 15-11-2019 i 4 dage:\ningen dosering");
    });

    it("non-repeating empty dosage period (variant 2)", () => {
        const dosage: Dosage = {
            "freeText": {
                "startDate": "2018-12-04",
                "text": "1,5 tabl om morgenen"
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 04-12-2018:\n1,5 tabl om morgenen");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 22-01-2020:\nTorsdag: 1 tablet morgen\nhver 2. uge");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 22-01-2020:\nTorsdag: 1 tablet morgen\nhver 3. uge");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 22-01-2020:\nTorsdag: 1 tablet efter behov morgen\nhver 3. uge");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 04-12-2018:\n1 tablet morgen hver 3. dag");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 04-12-2018:\n1 tablet efter behov hver 4. dag");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 04-12-2018:\n2 tabletter efter behov hver 4. dag");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 18-04-2019 i 6 dage:\nDag 0: 1 tablet efter behov");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 18-04-2019 i 6 dage:\nDag 1: 1 tablet efter behov");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 18-04-2019 i 6 dage:\nDag 1: 1 tablet efter behov højst 2 gange");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 18-04-2019 i 6 dage:\n1 tablet efter behov dagligt");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 18-04-2019 i 6 dage:\n1 tablet efter behov dagligt");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 18-04-2019 i 6 dage:\n1 tablet efter behov højst 2 gange dagligt");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 18-04-2019:\nDag 1: 1 tablet efter behov kl. 10:00");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 04-12-2018:\n1 tablet morgen hver 2. dag");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 04-12-2018:\n1 tablet hver 2. dag");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 04-12-2018:\n1 tablet efter behov middag hver 2. dag");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 04-12-2018:\n5 ml kl. 8:00 og 10 ml kl. 12:00 hver 2. dag");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 22-01-2020 i 5 dage - gentages hver 2. dag:\nDag 1: 1 tablet morgen\nDag 2: 2 tabletter morgen");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 22-01-2020 i 5 dage - gentages hver 2. dag:\nDag 1: 1 tablet efter behov morgen\nDag 2: 2 tabletter efter behov morgen");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 22-01-2020:\nMandag: 2 tabletter morgen\nTorsdag: 1 tablet morgen");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 22-01-2020 i 4 dage:\nMandag: 2 tabletter morgen\nTorsdag: 1 tablet morgen");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 22-01-2020:\nMandag: 2 tabletter morgen\nTorsdag: 1 tablet morgen og 2 tabletter aften");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 22-01-2020:\nMandag: 2 tabletter\nTorsdag: 1 tablet");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 22-01-2020:\nMandag: 2 tabletter\nTorsdag: 1 tablet 2 gange");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 22-01-2020:\nMandag: 2 tabletter efter behov\nTorsdag: 1 tablet efter behov");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 22-01-2020:\nMandag: 2 tabletter efter behov morgen\nTorsdag: 1 tablet efter behov morgen");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 22-01-2021 i 39 dage:\nOnsdag: 2 tabletter\nLørdag: 1 tablet");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 22-01-2021 i 4 dage:\nOnsdag: 2 tabletter\nLørdag: 1 tablet");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 22-01-2021 i 1 dag:\nOnsdag: 2 tabletter\nLørdag: 1 tablet");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 22-01-2021 i 39 dage:\nOnsdag: 2 tabletter\nLørdag: 1 tablet");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 22-01-2021 i 39 dage:\nOnsdag: 2 tabletter\nLørdag: 1 tablet");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 22-01-2020 i 3 dage:\nDag 1: 1 tablet\nDag 3: 2 tabletter\n\nDosering herefter:\nTorsdag: 2 tabletter\nSøndag: 1 tablet");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 22-01-2020 i 40 dage:\nMandag: 2 tabletter\nTorsdag: 1 tablet");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 22-01-2020 i 40 dage:\nMandag: 2 tabletter\nTorsdag: 1 tablet. Instruks: Bemærkninger til ugeskema");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 22-01-2020 i 3 dage:\nDag 1: 1 tablet\nDag 3: 2 tabletter\n\nDosering herefter:\nTorsdag: 2 tabletter\nSøndag: 1 tablet");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 22-01-2020 i 3 dage:\nOnsdag: 15 mg\nTorsdag: 15 mg");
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
                ],
                "isPartOfMultiPeriodDosage": false
            }
        };
        expect(renderer.render(converter.convertDosage(dosage))).to.equal("Dosering fra 13-04-2019 i 3 dage:\nDag 1: 2.5 ml middag\nDag 3: 2.5 ml middag");
    });
});
