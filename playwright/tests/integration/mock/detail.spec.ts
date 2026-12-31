import { expect, test } from '@playwright/test';
import { VariableEditor } from '../../pageobjects/VariableEditor';

let editor: VariableEditor;

test.beforeEach(async ({ page }) => {
  editor = await VariableEditor.openMock(page);
});

test('new text variable', async () => {
  await editor.tree.row(0).click();
  await editor.addVariable();
  await editor.tree.row(11).click();
  const details = editor.details;
  await details.expectTitle('Variable - NewVariable');

  await details.fill('myName', 'myValue', 'This is myName with a value of myValue');

  await details.expectValues('MicrosoftConnector', 'myName', 'myValue', 'This is myName with a value of myValue', 'Default');
  await details.expectTitle('Variable - myName');
  await editor.tree.row(11).expectValues(['myName', 'myValue']);
  await editor.tree.row(10).click();
  await details.expectTitle('Variable - ConnectorProvider');
  await editor.tree.row(11).click();

  await details.expectTitle('Variable - myName');
  await details.expectValues('MicrosoftConnector', 'myName', 'myValue', 'This is myName with a value of myValue', 'Default');
});

test('new password variable', async () => {
  await editor.tree.row(0).click();
  await editor.addVariable();
  await editor.tree.row(11).click();
  const details = editor.details;
  await details.expectTitle('Variable - NewVariable');

  await details.fill('myName', 'myValue', 'This is myName with a value of myValue', 'Password');

  await details.expectValues('MicrosoftConnector', 'myName', 'myValue', 'This is myName with a value of myValue', 'Password');
  await details.expectTitle('Variable - myName');
  await editor.tree.row(11).expectValues(['myName', '***']);
  await editor.tree.row(10).click();
  await details.expectTitle('Variable - ConnectorProvider');
  await editor.tree.row(11).click();

  await details.expectTitle('Variable - myName');
  await details.expectValues('MicrosoftConnector', 'myName', 'myValue', 'This is myName with a value of myValue', 'Password');
});

test('new daytime variable', async () => {
  await editor.tree.row(0).click();
  await editor.addVariable();
  await editor.tree.row(11).click();
  const details = editor.details;
  await details.expectTitle('Variable - NewVariable');

  await details.fill('myName', '12:15', 'This is myName with a value of myValue', 'Daytime');

  await details.expectValues('MicrosoftConnector', 'myName', '12:15', 'This is myName with a value of myValue', 'Daytime');
  await details.expectTitle('Variable - myName');
  await editor.tree.row(11).expectValues(['myName', '12:15']);
  await editor.tree.row(10).click();
  await details.expectTitle('Variable - ConnectorProvider');
  await editor.tree.row(11).click();

  await details.expectTitle('Variable - myName');
  await details.expectValues('MicrosoftConnector', 'myName', '12:15', 'This is myName with a value of myValue', 'Daytime');
});

test('new file variable', async () => {
  await editor.tree.row(0).click();
  await editor.addVariable();
  await editor.tree.row(11).click();
  const details = editor.details;
  await details.expectTitle('Variable - NewVariable');

  await details.fill('myName', '', 'This is myName with a value of myValue', 'File');
  await details.fileNameExtension.choose('txt');

  await details.expectValues('MicrosoftConnector', 'myName', '', 'This is myName with a value of myValue', 'File');
  await details.fileNameExtension.expectValue('txt');
  await details.expectTitle('Variable - myName');
  await editor.tree.row(11).expectValues(['myName', '']);
  await editor.tree.row(10).click();
  await details.expectTitle('Variable - ConnectorProvider');
  await editor.tree.row(11).click();

  await details.expectTitle('Variable - myName');
  await details.expectValues('MicrosoftConnector', 'myName', '', 'This is myName with a value of myValue', 'File');
  await details.fileNameExtension.expectValue('txt');
});

test('new enum variable', async () => {
  await editor.tree.row(0).click();
  await editor.addVariable();
  await editor.tree.row(11).click();
  const details = editor.details;
  await details.expectTitle('Variable - NewVariable');

  await details.fill('myName', 'Monday', 'This is myName with a value of Monday', 'Enum');

  await details.expectValues('MicrosoftConnector', 'myName', 'Monday', 'This is myName with a value of Monday', 'Enum');
  await details.listOfPossibleValues.expectValues('Monday');
  await details.expectTitle('Variable - myName');
  await editor.tree.row(11).expectValues(['myName', 'Monday']);
  await editor.tree.row(10).click();
  await details.expectTitle('Variable - ConnectorProvider');
  await editor.tree.row(11).click();

  await details.expectTitle('Variable - myName');
  await details.expectValues('MicrosoftConnector', 'myName', 'Monday', 'This is myName with a value of Monday', 'Enum');
  await details.listOfPossibleValues.expectValues('Monday');
});

test('selects a CRON expression with a comma as one enum value', async () => {
  await editor.tree.row(0).click();
  await editor.addVariable();
  await editor.tree.row(11).click();
  const cron = '0 0 10,15 ? * *';
  const details = editor.details;
  await details.fill('Schedule', 'Off', '', 'Enum');
  await details.listOfPossibleValues.addValue(cron);
  await details.enumValue.choose(cron);

  await details.listOfPossibleValues.expectValues('Off', cron);
  await details.enumValue.expectValue(cron);
  await editor.tree.row(11).expectValues(['Schedule', cron]);
});

test('add/delete enum variable', async () => {
  await editor.tree.row(0).click();
  await editor.addVariable();
  await editor.tree.row(11).click();
  const details = editor.details;

  await details.fill('myName', 'Monday', 'This is myName with a value of Monday', 'Enum');
  await details.listOfPossibleValues.addValue('Tuesday');
  await details.listOfPossibleValues.addValue('Wednesday');

  await details.listOfPossibleValues.expectValues('Monday', 'Tuesday', 'Wednesday');

  await details.enumValue.choose('Tuesday');
  await details.enumValue.expectValue('Tuesday');

  await details.enumValue.choose('Wednesday');
  await details.enumValue.expectValue('Wednesday');

  await details.enumValue.choose('Monday');

  await details.listOfPossibleValues.deleteValue('Tuesday');
  await details.listOfPossibleValues.deleteValue('Wednesday');

  await details.listOfPossibleValues.expectValues('Monday');
});

test('edit name', async () => {
  await editor.tree.row(0).click();
  await editor.tree.row(0).expectValues(['MicrosoftConnector', '']);
  const details = editor.details;
  await details.name.expectValue('MicrosoftConnector');

  await details.name.fill('Gugus');

  await editor.tree.row(1).click();
  await editor.tree.row(0).click();
  await editor.tree.row(0).expectValues(['Gugus', '']);
  await details.name.expectValue('Gugus');
});

test('edit value', async () => {
  await editor.tree.row(1).click();
  await editor.tree.row(1).expectValues(['AppId', 'MyAppId']);
  const details = editor.details;
  await details.value.expectValue('MyAppId');

  await details.value.fill('Gugus');

  await editor.tree.row(0).click();
  await editor.tree.row(1).click();
  await editor.tree.row(1).expectValues(['AppId', 'Gugus']);
  await details.value.expectValue('Gugus');
});

test('edit description', async () => {
  await editor.tree.row(1).click();
  await editor.tree.row(1).expectValues(['AppId', 'MyAppId']);
  const details = editor.details;
  await details.description.expectValue('Your Azure Application (client) ID');

  await details.description.fill('Gugus');

  await editor.tree.row(0).click();
  await editor.tree.row(1).click();
  await editor.tree.row(1).expectValues(['AppId', 'MyAppId']);
  await details.description.expectValue('Gugus');
});

test('edit metadata', async () => {
  await editor.tree.row(2).click();
  await editor.tree.row(2).expectValues(['SecretKey', '***']);
  const details = editor.details;
  await details.metaData.expectValue('Password');

  await details.metaData.choose('Default');

  await editor.tree.row(0).click();
  await editor.tree.row(2).click();
  await editor.tree.row(2).expectValues(['SecretKey', 'MySecretKey']);
  await details.metaData.expectValue('Default');
});

test('show password', async () => {
  await editor.tree.row(2).click();
  await editor.tree.row(2).expectValues(['SecretKey', '***']);
  const details = editor.details;
  await details.value.expectType('password');
  await details.value.showPassword.click();
  await details.value.expectType('text');
  await details.value.showPassword.click();
  await details.value.expectType('password');
});

test('empty details', async () => {
  await expect(editor.details.locator.locator('p')).toHaveText('Select a Variable to edit its properties.');
});

test('toggle details', async () => {
  await expect(editor.details.locator).toBeVisible();
  await editor.toolbar.detailsToggle.click();
  await expect(editor.details.locator).toBeHidden();
  await editor.toolbar.detailsToggle.click();
  await expect(editor.details.locator).toBeVisible();
});

test('delete selected', async () => {
  await editor.tree.row(1).click();
  await editor.tree.row(1).expectValues(['AppId', 'MyAppId']);
  const details = editor.details;
  await details.expectTitle('Variable - AppId');
  await details.expectValues('MicrosoftConnector', 'AppId', 'MyAppId', 'Your Azure Application (client) ID', 'Default');

  await editor.delete.click();

  await editor.tree.row(1).expectValues(['SecretKey', '***']);
  await details.expectValues('MicrosoftConnector', 'SecretKey', 'MySecretKey', 'Secret key from your applications "certificates & secrets"', 'Password');
});

test('add existing', async () => {
  await editor.tree.row(0).click();
  await editor.addVariable();
  await editor.tree.expectRowCount(12);

  const details = editor.details;
  await details.name.fill('AppId');

  await editor.tree.expectRowCount(12);
});
