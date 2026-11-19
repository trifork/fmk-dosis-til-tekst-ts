
import { assert, expect } from 'chai';

import { XML160Generator, DosagePeriod } from "../../../main/ts/index";

import * as xmlvalidator from 'xsd-schema-validator';
import { formatXml } from '../formatXml';

const beginDate = new Date(2010, 0, 1);
const endDate = new Date(2110, 0, 1);

function pokeDummyPrecondition(xml: string) {
    return xml.replace(">", "><Precondition><ValidFrom>2026-04-15</ValidFrom></Precondition>");
}

async function validateXml(xml: string) {
    const xmlWithPrecondition = pokeDummyPrecondition(xml);
    const result = await xmlvalidator.validateXML('<?xml version="1.0" encoding="UTF-8"?>' + xmlWithPrecondition, 'target/fmk-schemas/schemas/fmk-1.6.0-all-types.xsd');
    assert.strictEqual(result.valid, true);
}

function expectFixed(xml: string) {
    expect(xml).to.contain("<Fixed>")
        .and.to.contain("</Fixed>")
        .and.not.to.contain("<PRN>")
        .and.not.to.contain("</PRN>");
}

function expectAccordingToNeed(xml: string) {
    expect(xml).to.contain("<PRN>")
        .and.to.contain("</PRN>")
        .and.not.to.contain("<Fixed>")
        .and.not.to.contain("</Fixed>");
    ;
}

describe('XML160Generator M+M+A+N', () => {

    it('should handle M+M+A+N dose, testing entire xml structure', async () => {
        const generator = new XML160Generator();
        const xml = generator.generateXml([new DosagePeriod('M+M+A+N', '1+2+3+4', 1, beginDate, endDate)], 'tablet', 'tabletter', 'tages med rigeligt vand');
        expect(formatXml(xml)).to.equal(`<Dosage xmlns="http://fmk-teknik.dk/160">
    <UnitTexts>
        <Singular>tablet</Singular>
        <Plural>tabletter</Plural>
    </UnitTexts>
    <DosagePeriod>
        <PeriodLength>36525</PeriodLength>
        <Fixed>
            <Instruction>
                <FreeText>tages med rigeligt vand</FreeText>
            </Instruction>
            <IterationInterval>1</IterationInterval>
            <Day>
                <Index>1</Index>
                <Dosage>
                    <PartOfDayDosage>
                        <Morning>
                            <Quantity>1</Quantity>
                        </Morning>
                        <Noon>
                            <Quantity>2</Quantity>
                        </Noon>
                        <Evening>
                            <Quantity>3</Quantity>
                        </Evening>
                        <Night>
                            <Quantity>4</Quantity>
                        </Night>
                    </PartOfDayDosage>
                </Dosage>
            </Day>
        </Fixed>
    </DosagePeriod>
</Dosage>`);

        await validateXml(xml);
    });

    it('should handle M dose without enddate', async () => {
        const generator = new XML160Generator();
        const xml = generator.generateXml([new DosagePeriod('M+M+A+N', '1', 1, beginDate, undefined)], 'tablet', 'tabletter', 'tages med rigeligt vand');
        expect(formatXml(xml)).to.equal(`<Dosage xmlns="http://fmk-teknik.dk/160">
    <UnitTexts>
        <Singular>tablet</Singular>
        <Plural>tabletter</Plural>
    </UnitTexts>
    <DosagePeriod>
        <Fixed>
            <Instruction>
                <FreeText>tages med rigeligt vand</FreeText>
            </Instruction>
            <IterationInterval>1</IterationInterval>
            <Day>
                <Index>1</Index>
                <Dosage>
                    <PartOfDayDosage>
                        <Morning>
                            <Quantity>1</Quantity>
                        </Morning>
                    </PartOfDayDosage>
                </Dosage>
            </Day>
        </Fixed>
    </DosagePeriod>
</Dosage>`);
        expectFixed(xml)
        await validateXml(xml);
    });

    it('should interpret duration in days from supplementaryText', async () => {
        const generator = new XML160Generator();
        const xml = generator.generateXml([new DosagePeriod('M+M+A+N', '1', 1, beginDate, undefined)], 'tablet', 'tabletter', 'i 10 dage');
        expect(formatXml(xml)).to.equal(`<Dosage xmlns="http://fmk-teknik.dk/160">
    <UnitTexts>
        <Singular>tablet</Singular>
        <Plural>tabletter</Plural>
    </UnitTexts>
    <DosagePeriod>
        <PeriodLength>10</PeriodLength>
        <Fixed>
            <IterationInterval>1</IterationInterval>
            <Day>
                <Index>1</Index>
                <Dosage>
                    <PartOfDayDosage>
                        <Morning>
                            <Quantity>1</Quantity>
                        </Morning>
                    </PartOfDayDosage>
                </Dosage>
            </Day>
        </Fixed>
    </DosagePeriod>
</Dosage>`);
        expectFixed(xml)
        await validateXml(xml);
    });

    it('should interpret duration in weeks from supplementaryText', async () => {
        const generator = new XML160Generator();
        const xml = generator.generateXml([new DosagePeriod('M+M+A+N', '1', 1, beginDate, undefined)], 'tablet', 'tabletter', 'i 2 uger');
        expect(formatXml(xml)).to.equal(`<Dosage xmlns="http://fmk-teknik.dk/160">
    <UnitTexts>
        <Singular>tablet</Singular>
        <Plural>tabletter</Plural>
    </UnitTexts>
    <DosagePeriod>
        <PeriodLength>14</PeriodLength>
        <Fixed>
            <IterationInterval>1</IterationInterval>
            <Day>
                <Index>1</Index>
                <Dosage>
                    <PartOfDayDosage>
                        <Morning>
                            <Quantity>1</Quantity>
                        </Morning>
                    </PartOfDayDosage>
                </Dosage>
            </Day>
        </Fixed>
    </DosagePeriod>
</Dosage>`);
        expectFixed(xml)
        await validateXml(xml);
    });

    it('should interpret duration and keep remaining supplementaryText after', async () => {
        const generator = new XML160Generator();
        const xml = generator.generateXml([new DosagePeriod('M+M+A+N', '1', 1, beginDate, undefined)], 'tablet', 'tabletter', 'i 1 uge, efter et måltid');
        expect(formatXml(xml)).to.equal(`<Dosage xmlns="http://fmk-teknik.dk/160">
    <UnitTexts>
        <Singular>tablet</Singular>
        <Plural>tabletter</Plural>
    </UnitTexts>
    <DosagePeriod>
        <PeriodLength>7</PeriodLength>
        <Fixed>
            <Instruction>
                <FreeText>efter et måltid</FreeText>
            </Instruction>
            <IterationInterval>1</IterationInterval>
            <Day>
                <Index>1</Index>
                <Dosage>
                    <PartOfDayDosage>
                        <Morning>
                            <Quantity>1</Quantity>
                        </Morning>
                    </PartOfDayDosage>
                </Dosage>
            </Day>
        </Fixed>
    </DosagePeriod>
</Dosage>`);
        expectFixed(xml)
        await validateXml(xml);
    });

    it('should interpret duration and keep remaining supplementaryText before', async () => {
        const generator = new XML160Generator();
        const xml = generator.generateXml([new DosagePeriod('M+M+A+N', '1', 1, beginDate, undefined)], 'tablet', 'tabletter', 'ved et måltid i 5 dage');
        expect(formatXml(xml)).to.equal(`<Dosage xmlns="http://fmk-teknik.dk/160">
    <UnitTexts>
        <Singular>tablet</Singular>
        <Plural>tabletter</Plural>
    </UnitTexts>
    <DosagePeriod>
        <PeriodLength>5</PeriodLength>
        <Fixed>
            <Instruction>
                <FreeText>ved et måltid</FreeText>
            </Instruction>
            <IterationInterval>1</IterationInterval>
            <Day>
                <Index>1</Index>
                <Dosage>
                    <PartOfDayDosage>
                        <Morning>
                            <Quantity>1</Quantity>
                        </Morning>
                    </PartOfDayDosage>
                </Dosage>
            </Day>
        </Fixed>
    </DosagePeriod>
</Dosage>`);
        expectFixed(xml)
        await validateXml(xml);
    });

    it('should handle M dose', async () => {
        const generator = new XML160Generator();
        const xml = generator.generateXml([new DosagePeriod('M+M+A+N', '1', 1, beginDate, endDate)], 'tablet', 'tabletter', 'tages med rigeligt vand');
        expect(formatXml(xml)).to.contain(`
            <Day>
                <Index>1</Index>
                <Dosage>
                    <PartOfDayDosage>
                        <Morning>
                            <Quantity>1</Quantity>
                        </Morning>
                    </PartOfDayDosage>
                </Dosage>
            </Day>`);
        expectFixed(xml);
        await validateXml(xml);
    });

    it('should handle M+M dose', async () => {
        const generator = new XML160Generator();
        const xml = generator.generateXml([new DosagePeriod('M+M+A+N', '1+2', 1, beginDate, endDate)], 'tablet', 'tabletter', 'tages med rigeligt vand');
        expect(formatXml(xml)).to.contain(`
            <Day>
                <Index>1</Index>
                <Dosage>
                    <PartOfDayDosage>
                        <Morning>
                            <Quantity>1</Quantity>
                        </Morning>
                        <Noon>
                            <Quantity>2</Quantity>
                        </Noon>
                    </PartOfDayDosage>
                </Dosage>
            </Day>`);
        expectFixed(xml);
        await validateXml(xml);
    });

    it('should handle M+M+A dose', async () => {
        const generator = new XML160Generator();
        const xml = generator.generateXml([new DosagePeriod('M+M+A+N', '1+2+3', 1, beginDate, endDate)], 'tabletter', 'tages med rigeligt vand');
        expect(formatXml(xml)).to.contain(`
            <Day>
                <Index>1</Index>
                <Dosage>
                    <PartOfDayDosage>
                        <Morning>
                            <Quantity>1</Quantity>
                        </Morning>
                        <Noon>
                            <Quantity>2</Quantity>
                        </Noon>
                        <Evening>
                            <Quantity>3</Quantity>
                        </Evening>
                    </PartOfDayDosage>
                </Dosage>
            </Day>`);
        expectFixed(xml);
        await validateXml(xml);
    });

    it('should handle A dose', async () => {
        const generator = new XML160Generator();
        const xml = generator.generateXml([new DosagePeriod('M+M+A+N', '0+0+0+0.5', 1, beginDate, endDate)], 'tablet', 'tabletter');
        expect(formatXml(xml)).to.contain(`
            <Day>
                <Index>1</Index>
                <Dosage>
                    <PartOfDayDosage>
                        <Night>
                            <Quantity>0.5</Quantity>
                        </Night>
                    </PartOfDayDosage>
                </Dosage>
            </Day>`);
        expect(xml).to.not.contain("morning").and.not.contain("noon").and.not.contain("evening");
        expectFixed(xml);
        await validateXml(xml);
    });
});

describe('XML160Generator N daglig', () => {

    it('should handle 1', async () => {
        const generator = new XML160Generator();
        const xml = generator.generateXml([new DosagePeriod('N daglig', '1', 1, beginDate, endDate)], 'tablet', 'tabletter');
        expect(formatXml(xml)).to.contain(`
            <Day>
                <Index>1</Index>
                <Dosage>
                    <TimesPerDayDosage>
                        <Quantity>1</Quantity>
                        <TimesPerDay>1</TimesPerDay>
                    </TimesPerDayDosage>
                </Dosage>
            </Day>`);
        expectFixed(xml);
        await validateXml(xml);
    });

    it('should handle 1;2', async () => {
        const generator = new XML160Generator();

        assert.throws(() => {
            generator.generateXml([new DosagePeriod('N daglig', '1;2', 1, beginDate, endDate)], 'tablet', 'tabletter');
        });

        // const xml = generator.generateXml([new DosagePeriod('N daglig', '1;2', 1, beginDate, endDate)], 'tablet', 'tabletter');
        // expect(formatXml(xml)).to.contain(`
        //     <Day>
        //         <Index>1</Index>
        //             <TimesPerDayDosage>
        //                 <Quantity>1</Quantity>
        //                 <TimesPerDay>1</TimesPerDay>
        //             </TimesPerDayDosage>
        //             <TimesPerDayDosage>
        //                 <Quantity>2</Quantity>
        //                 <TimesPerDay>1</TimesPerDay>
        //             </TimesPerDayDosage>
        //         </Dosage>
        //     </Day>`);
        // expectFixed(xml);
        // await validateXml(xml);
    });


    it('should handle dag 1: 3 dag 2: 4 dose', async () => {
        const generator = new XML160Generator();
        const xml = generator.generateXml([new DosagePeriod('N daglig', 'dag 1: 3 dag 2: 4', 1, beginDate, endDate)], 'tablet', 'tabletter');
        expect(formatXml(xml)).to.contain(`
            <Day>
                <Index>1</Index>
                <Dosage>
                    <TimesPerDayDosage>
                        <Quantity>3</Quantity>
                        <TimesPerDay>1</TimesPerDay>
                    </TimesPerDayDosage>
                </Dosage>
            </Day>
            <Day>
                <Index>2</Index>
                <Dosage>
                    <TimesPerDayDosage>
                        <Quantity>4</Quantity>
                        <TimesPerDay>1</TimesPerDay>
                    </TimesPerDayDosage>
                </Dosage>
            </Day>`);
        expectFixed(xml);
        await validateXml(xml);
    });


    it('should handle dag 1: 2;3 dag 2: 4;5 dose', async () => {
        const generator = new XML160Generator();

        assert.throws(() => {
            generator.generateXml([new DosagePeriod('N daglig', 'dag 1: 2;3 dag 2: 4;5', 1, beginDate, endDate)], 'tablet', 'tabletter');
        });

        // const xml = generator.generateXml([new DosagePeriod('N daglig', 'dag 1: 2;3 dag 2: 4;5', 1, beginDate, endDate)], 'tablet', 'tabletter');
        // expect(formatXml(xml)).to.contain(`
        //     <Day>
        //         <Index>1</Index>
        //         <Dosage>
        //             <TimesPerDayDosage>
        //                 <Quantity>2</Quantity>
        //                 <TimesPerDay>1</TimesPerDay>
        //             </TimesPerDayDosage>
        //             <TimesPerDayDosage>
        //                 <Quantity>3</Quantity>
        //                 <TimesPerDay>1</TimesPerDay>
        //             </TimesPerDayDosage>
        //         </Dosage>
        //     </Day>
        //     <Day>
        //         <Index>2</Index>
        //         <Dosage>
        //             <TimesPerDayDosage>
        //                 <Quantity>4</Quantity>
        //                 <TimesPerDay>1</TimesPerDay>
        //             </TimesPerDayDosage>
        //             <TimesPerDayDosage>
        //                 <Quantity>5</Quantity>
        //                 <TimesPerDay>1</TimesPerDay>
        //             </TimesPerDayDosage>
        //         </Dosage>
        //     </Day>`);
        // expectFixed(xml);
        // await validateXml(xml);
    });
});

describe('XML160Generator PN', () => {

    it('should handle 1', async () => {
        const generator = new XML160Generator();
        const xml = generator.generateXml([new DosagePeriod('PN', '1', 1, beginDate, endDate)], 'tablet', 'tabletter');
        expect(formatXml(xml)).to.contain(`
            <Day>
                <Index>1</Index>
                <Dosage>
                    <TimesPerDayDosage>
                        <Quantity>1</Quantity>
                        <TimesPerDay>1</TimesPerDay>
                    </TimesPerDayDosage>
                </Dosage>
            </Day>`);

        expectAccordingToNeed(xml);
        await validateXml(xml);
    });

    it('should handle 1;2', async () => {
        const generator = new XML160Generator();

        assert.throws(() => {
            generator.generateXml([new DosagePeriod('PN', '1;2', 1, beginDate, endDate)], 'tablet', 'tabletter');
        });

        // const xml = generator.generateXml([new DosagePeriod('PN', '1;2', 1, beginDate, endDate)], 'tablet', 'tabletter');
        // expect(formatXml(xml)).to.contain(`
        //     <Day>
        //         <Index>1</Index>
        //         <Dosage>
        //             <TimesPerDayDosage>
        //                 <Quantity>1</Quantity>
        //                 <TimesPerDay>1</TimesPerDay>
        //             </TimesPerDayDosage>
        //             <TimesPerDayDosage>
        //                 <Quantity>2</Quantity>
        //                 <TimesPerDay>1</TimesPerDay>
        //             </TimesPerDayDosage>
        //         </Dosage>
        //     </Day>`);
        // expectAccordingToNeed(xml);
        // await validateXml(xml);
    });


    it('should handle dag 1: 3 dag 2: 4 dose', async () => {
        const generator = new XML160Generator();
        const xml = generator.generateXml([new DosagePeriod('PN', 'dag 1: 3 dag 2: 4', 1, beginDate, endDate)], 'tablet', 'tabletter');
        expect(formatXml(xml)).to.contain(`
            <Day>
                <Index>1</Index>
                <Dosage>
                    <TimesPerDayDosage>
                        <Quantity>3</Quantity>
                        <TimesPerDay>1</TimesPerDay>
                    </TimesPerDayDosage>
                </Dosage>
            </Day>
            <Day>
                <Index>2</Index>
                <Dosage>
                    <TimesPerDayDosage>
                        <Quantity>4</Quantity>
                        <TimesPerDay>1</TimesPerDay>
                    </TimesPerDayDosage>
                </Dosage>
            </Day>`);
        expectAccordingToNeed(xml);
        await validateXml(xml);
    });
});

describe('XML160Generator Multiperiode', () => {

    it('should handle {M+M+A+N}{N daglig}{PN} dose, testing entire xml structure', async () => {
        const generator = new XML160Generator();
        const xml = generator.generateXml([
            new DosagePeriod('M+M+A+N', '1+2+3+4', 1, new Date(2010, 0, 1), new Date(2010, 0, 10)),
            new DosagePeriod('N daglig', '1', 1, new Date(2010, 0, 11), new Date(2010, 0, 20)),
            new DosagePeriod('PN', 'dag 1: 3 dag 2: 4', 2, new Date(2010, 0, 21), new Date(2010, 0, 30))
        ], 'tablet', 'tabletter', 'tages med rigeligt vand');
        expect(formatXml(xml)).to.equal(`<Dosage xmlns="http://fmk-teknik.dk/160">
    <UnitTexts>
        <Singular>tablet</Singular>
        <Plural>tabletter</Plural>
    </UnitTexts>
    <DosagePeriod>
        <PeriodLength>10</PeriodLength>
        <Fixed>
            <Instruction>
                <FreeText>tages med rigeligt vand</FreeText>
            </Instruction>
            <IterationInterval>1</IterationInterval>
            <Day>
                <Index>1</Index>
                <Dosage>
                    <PartOfDayDosage>
                        <Morning>
                            <Quantity>1</Quantity>
                        </Morning>
                        <Noon>
                            <Quantity>2</Quantity>
                        </Noon>
                        <Evening>
                            <Quantity>3</Quantity>
                        </Evening>
                        <Night>
                            <Quantity>4</Quantity>
                        </Night>
                    </PartOfDayDosage>
                </Dosage>
            </Day>
        </Fixed>
    </DosagePeriod>
    <DosagePeriod>
        <PeriodLength>10</PeriodLength>
        <Fixed>
            <Instruction>
                <FreeText>tages med rigeligt vand</FreeText>
            </Instruction>
            <IterationInterval>1</IterationInterval>
            <Day>
                <Index>1</Index>
                <Dosage>
                    <TimesPerDayDosage>
                        <Quantity>1</Quantity>
                        <TimesPerDay>1</TimesPerDay>
                    </TimesPerDayDosage>
                </Dosage>
            </Day>
        </Fixed>
    </DosagePeriod>
    <DosagePeriod>
        <PeriodLength>10</PeriodLength>
        <PRN>
            <Instruction>
                <FreeText>tages med rigeligt vand</FreeText>
            </Instruction>
            <IterationInterval>2</IterationInterval>
            <Day>
                <Index>1</Index>
                <Dosage>
                    <TimesPerDayDosage>
                        <Quantity>3</Quantity>
                        <TimesPerDay>1</TimesPerDay>
                    </TimesPerDayDosage>
                </Dosage>
            </Day>
            <Day>
                <Index>2</Index>
                <Dosage>
                    <TimesPerDayDosage>
                        <Quantity>4</Quantity>
                        <TimesPerDay>1</TimesPerDay>
                    </TimesPerDayDosage>
                </Dosage>
            </Day>
        </PRN>
    </DosagePeriod>
</Dosage>`);

        await validateXml(xml);
    });

    it('should handle dag 1: 2;3 dag 2: 4;5 dose', async () => {
        const generator = new XML160Generator();

        assert.throws(() => {
            generator.generateXml([new DosagePeriod('PN', 'dag 1: 2;3 dag 2: 4;5', 1, beginDate, endDate)], 'tablet', 'tabletter');
        });

    //     const xml = generator.generateXml([new DosagePeriod('PN', 'dag 1: 2;3 dag 2: 4;5', 1, beginDate, endDate)], 'tablet', 'tabletter');
    //     expect(formatXml(xml)).to.contain(`
    //         <Day>
    //             <Index>1</Index>
    //             <Dosage>
    //                 <TimesPerDayDosage>
    //                     <Quantity>2</Quantity>
    //                     <TimesPerDay>1</TimesPerDay>
    //                 </TimesPerDayDosage>
    //                 <TimesPerDayDosage>
    //                     <Quantity>3</Quantity>
    //                     <TimesPerDay>1</TimesPerDay>
    //                 </TimesPerDayDosage>
    //             </Dosage>
    //         </Day>
    //         <Day>
    //             <Index>2</Index>
    //             <Dosage>
    //                 <TimesPerDayDosage>
    //                     <Quantity>4</Quantity>
    //                     <TimesPerDay>1</TimesPerDay>
    //                 </TimesPerDayDosage>
    //                 <TimesPerDayDosage>
    //                     <Quantity>5</Quantity>
    //                     <TimesPerDay>1</TimesPerDay>
    //                 </TimesPerDayDosage>
    //             </Dosage>
    //         </Day>`);
    //     expectAccordingToNeed(xml);
    //     await validateXml(xml);
    });
});
