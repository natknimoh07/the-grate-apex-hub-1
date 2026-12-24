import { fact, type PastFactsByLesson } from '@/data/past-facts/types';

export const HB1_COMPAPP_FACTS: PastFactsByLesson = {
  'compapp-01': [
    fact('zsevcv 66yqj1', 'Excel treats valid dates as numbers, so they are right-aligned by default, and an entire column is referred to as B:B.'),
    fact('1e428yt', 'A number is accepted as text when it is entered with a leading apostrophe (’).'),
    fact('17exd12', 'A number entry may contain digits, a decimal point, a plus or minus sign, and E for scientific notation, but not an asterisk.'),
    fact('tich4h', 'When a cell shows ####, the number or date is too wide for the column; widening the column shows it.'),
    fact('lhrurn', 'By default, text is aligned to the left of a cell and numbers to the right.'),
    fact('sbbkb3 okvs0t', 'Excel stores a date internally as a serial number so that dates can be used in calculations: 1 January 1900 is serial number 1 and 1 February 1900 is 32. Times are stored as fractions of a day.'),
    fact('4gxlc7 182soyh xxwrlm', 'Key shortcuts: F2 puts the active cell into edit mode, so its formula can be seen; Ctrl + Page Up activates the previous sheet; Shift + Space selects the whole row.'),
    fact('3kc5bl arvjyk 2g1st9', 'Ctrl + # applies the default date format and Ctrl + @ the default time format; Ctrl + ; enters the current date in a cell.'),
  ],
  'compapp-02': [
    fact('1q65ffn', 'A named range in Excel is a cell or range given a descriptive name, so a formula can say Sales instead of A1:A10.'),
    fact('1wgke0m', 'An advantage of formulas is that you can change a cell entry and Excel recalculates every result that depends on it.'),
    fact('18ei6wq', 'Excel stores a date as a serial number that counts days: 1 is 1 January 1900. Serial number 777 is 16 February 1902 when counted by the calendar (365 days in 1900, 365 in 1901, and 47 more). Excel itself shows 15 February, because it wrongly counts a 29 February 1900.'),
    fact('11j8iu1', 'A formula can be introduced with an equals sign, plus or minus (Excel adds the equals sign); an asterisk or a hash cannot begin a formula.'),
    fact('18brueq', 'A circular reference is a formula that refers back to the cell it is entered in, for example a formula in cell VII23 that contains VII23.'),
    fact('6r5qf7', 'A defined name must start with a letter or an underscore and cannot contain spaces; its maximum length is 255 characters, not 355.'),
    fact('3eh3e3', 'An absolute cell reference such as $A$1 does not change when the formula is copied to another cell.'),
    fact('j1sxm6', 'Excel works out multiplication and division before addition and subtraction, and comparisons last: with A1 = 3 and B1 = 6, B1/A1×B1−A1 is 9 and (B1×A1)/B1+A1×B1 is 21, so asking whether 9 is at least 21 gives FALSE.'),
  ],
  'compapp-03': [
    fact('1grcu31', 'In =OR(NOT(TRUE()), FALSE()) the NOT gives FALSE, and OR of FALSE and FALSE is FALSE.'),
  ],
  'compapp-04': [
    fact('1jnlp4w', 'If =NOW() is entered in a cell formatted as General, Excel shows a readable date and time, such as 9/04/2015 14:30.'),
    fact('1kwg9af', 'The keyboard shortcut to undo the last command in Excel is Ctrl + Z.'),
    fact('ddvxu6', 'Both Ctrl + I and Ctrl + 3 turn italic formatting on and off in Excel.'),
    fact('avww13', 'The Insert dialog box for cells offers Shift cells right, Shift cells down, Entire row and Entire column, but not “Shift cells left”.'),
    fact('7c4csd', 'To select a whole column, click the grey column heading (the column letter) at the top.'),
    fact('f4br6x 1i35c0m', 'Freeze Panes is on the View tab and has no default keyboard shortcut. Freeze Top Row keeps row 1 visible while you scroll down.'),
  ],
  'compapp-06': [
    fact('gjlt08', 'The Ctrl key is held down to select several separate files to open together (Shift selects a continuous range).'),
  ],
  'compapp-07': [
    fact('1uaphyn', 'Filtering a table only hides the rows that do not match the criteria; they are not deleted and come back when the filter is cleared.'),
    fact('1tmrbz6', 'Text to Columns splits the text in one column into several columns, using a delimiter such as a comma or a space.'),
  ],
  'compapp-08': [
    fact('1adjhia', 'The New Slide command is on the Home tab.'),
    fact('17h8hrd', 'To select slides that are not next to each other, hold down Ctrl while clicking each slide.'),
    fact('dygt56', 'PowerPoint’s standard slide layouts include Title Slide, Title and Content, Section Header, Two Content, Comparison, Title Only, Blank, Content with Caption and Picture with Caption; “Video with caption” is not one of them.'),
    fact('4jyme0', 'A Section groups the slides of a long presentation under a label, making it easier to organise and move around in.'),
    fact('rpleq1', 'The Format Painter copies the formatting of one selection and applies it to another object.'),
  ],
  'compapp-10': [
    fact('lbf3m7 1w7f21o', 'Slide Sorter view shows the slides as thumbnails and lets you apply formatting, such as a transition, to many slides at once.'),
    fact('1scseyh', 'Slide Show view fills the whole screen with the presentation so that you can see it as the audience will.'),
  ],
  'compapp-09': [
    fact('120qm6y', 'A slide layout arranges the content of a slide. Each layout has a descriptive name and a picture of where its placeholders lie, and layouts hold different types of placeholder. Placeholder text and icons disappear as soon as you type or insert something.'),
  ],
};
