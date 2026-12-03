---
editUrl: false
next: false
prev: false
title: "ariary"
---

Malagasy Ariary amounts: format, read, words and franc conversion. Part of malagasy-intl by
Mdgascar.

## Classes

### MalagasyIntlError

Error thrown by malagasy-intl functions. Check `code`, which is the same in every language.

#### Example

```ts
try {
  spell(-1);
} catch (error) {
  if (error instanceof MalagasyIntlError && error.code === 'OUT_OF_RANGE') {
    // handle it
  }
}
```

#### Extends

- `Error`

#### Constructors

##### Constructor

> **new MalagasyIntlError**(`code`, `message`): [`MalagasyIntlError`](/malagasy-docs/docs/reference/js/ariary/#malagasyintlerror)

Creates an error with a shared spec code.

###### Parameters

###### code

[`ErrorCode`](/malagasy-docs/docs/reference/js/ariary/#errorcode)

Shared spec error code.

###### message

`string`

Human-readable explanation, in English.

###### Returns

[`MalagasyIntlError`](/malagasy-docs/docs/reference/js/ariary/#malagasyintlerror)

###### Overrides

`Error.constructor`

#### Properties

##### code

> `readonly` **code**: [`ErrorCode`](/malagasy-docs/docs/reference/js/ariary/#errorcode)

Why the call failed; the same code in every language.

##### name

> `readonly` **name**: `"MalagasyIntlError"` = `'MalagasyIntlError'`

Always `'MalagasyIntlError'`.

###### Overrides

`Error.name`

#### Methods

##### \[hasInstance\]()

> `static` **\[hasInstance\]**(`value`): `boolean`

Makes `instanceof MalagasyIntlError` true for errors from any malagasy-intl package or build.

###### Parameters

###### value

`unknown`

Any value, usually a caught error.

###### Returns

`boolean`

`true` when `value` is an malagasy-intl error.

###### Remarks

Each package, and its ESM and CommonJS builds, has its own copy of this class,
so the check looks at the error's shape instead of its prototype chain.

## Interfaces

### AmountResultOptions

Options for the functions that give back an amount.

#### Example

```ts
const options: AmountResultOptions = { as: 'text' };
```

#### Properties

##### as?

> `readonly` `optional` **as?**: [`AmountResultKind`](/malagasy-docs/docs/reference/js/ariary/#amountresultkind)

`number` (default), or `text` for the exact decimal digits.

***

### AriaryFormatOptions

Layout options for [formatAriary](/malagasy-docs/docs/reference/js/ariary/#formatariary) and [formatFmg](/malagasy-docs/docs/reference/js/ariary/#formatfmg).

#### Example

```ts
const options: AriaryFormatOptions = { grouping: 'dot', symbolPosition: 'after' };
```

#### Extends

- [`AriarySeparatorOptions`](/malagasy-docs/docs/reference/js/ariary/#ariaryseparatoroptions)

#### Properties

##### currencyDisplay?

> `readonly` `optional` **currencyDisplay?**: [`AriaryCurrencyDisplay`](/malagasy-docs/docs/reference/js/ariary/#ariarycurrencydisplay)

`symbol` (default, `Ar`) or the ISO `code` (`MGA`).

##### decimal?

> `readonly` `optional` **decimal?**: [`AriaryDecimal`](/malagasy-docs/docs/reference/js/ariary/#ariarydecimal)

Decimal separator: `comma` (default), or `dot` for another convention.

###### Inherited from

[`AriarySeparatorOptions`](/malagasy-docs/docs/reference/js/ariary/#ariaryseparatoroptions).[`decimal`](/malagasy-docs/docs/reference/js/ariary/#ariaryseparatoroptions)

##### grouping?

> `readonly` `optional` **grouping?**: [`AriaryGrouping`](/malagasy-docs/docs/reference/js/ariary/#ariarygrouping)

Thousand separator: `space` (default), `dot`, `comma` for another convention, or `none` for
no separator at all (`1500,5`; reading then accepts only digits and one decimal mark).

###### Inherited from

[`AriarySeparatorOptions`](/malagasy-docs/docs/reference/js/ariary/#ariaryseparatoroptions).[`grouping`](/malagasy-docs/docs/reference/js/ariary/#ariaryseparatoroptions)

##### symbolPosition?

> `readonly` `optional` **symbolPosition?**: [`AriarySymbolPosition`](/malagasy-docs/docs/reference/js/ariary/#ariarysymbolposition)

Symbol `after` (default) or `before` the amount.

***

### AriaryParseOptions

Options for reading amounts: which `grouping` and `decimal` separators the text uses, and
what to give back. Without `grouping`, every Malagasy one is accepted (spaces or dot);
`decimal` defaults to a comma. Say so for text in another convention:
`{ grouping: 'comma', decimal: 'dot' }`.

#### Example

```ts
const english: AriaryParseOptions = { grouping: 'comma', decimal: 'dot' };
```

#### Extends

- [`AriarySeparatorOptions`](/malagasy-docs/docs/reference/js/ariary/#ariaryseparatoroptions)

#### Properties

##### as?

> `readonly` `optional` **as?**: [`AmountResultKind`](/malagasy-docs/docs/reference/js/ariary/#amountresultkind)

`number` (default), or `text` for the exact decimal digits of any amount.

##### decimal?

> `readonly` `optional` **decimal?**: [`AriaryDecimal`](/malagasy-docs/docs/reference/js/ariary/#ariarydecimal)

Decimal separator: `comma` (default), or `dot` for another convention.

###### Inherited from

[`AriarySeparatorOptions`](/malagasy-docs/docs/reference/js/ariary/#ariaryseparatoroptions).[`decimal`](/malagasy-docs/docs/reference/js/ariary/#ariaryseparatoroptions)

##### grouping?

> `readonly` `optional` **grouping?**: [`AriaryGrouping`](/malagasy-docs/docs/reference/js/ariary/#ariarygrouping)

Thousand separator: `space` (default), `dot`, `comma` for another convention, or `none` for
no separator at all (`1500,5`; reading then accepts only digits and one decimal mark).

###### Inherited from

[`AriarySeparatorOptions`](/malagasy-docs/docs/reference/js/ariary/#ariaryseparatoroptions).[`grouping`](/malagasy-docs/docs/reference/js/ariary/#ariaryseparatoroptions)

***

### AriarySeparatorOptions

Separator options for formatting and reading amounts.

#### Example

```ts
const english: AriarySeparatorOptions = { grouping: 'comma', decimal: 'dot' };
```

#### Extended by

- [`AriaryFormatOptions`](/malagasy-docs/docs/reference/js/ariary/#ariaryformatoptions)
- [`AriaryParseOptions`](/malagasy-docs/docs/reference/js/ariary/#ariaryparseoptions)

#### Properties

##### decimal?

> `readonly` `optional` **decimal?**: [`AriaryDecimal`](/malagasy-docs/docs/reference/js/ariary/#ariarydecimal)

Decimal separator: `comma` (default), or `dot` for another convention.

##### grouping?

> `readonly` `optional` **grouping?**: [`AriaryGrouping`](/malagasy-docs/docs/reference/js/ariary/#ariarygrouping)

Thousand separator: `space` (default), `dot`, `comma` for another convention, or `none` for
no separator at all (`1500,5`; reading then accepts only digits and one decimal mark).

## Type Aliases

### AmountResultKind

> **AmountResultKind** = `"number"` \| `"text"`

What the functions that compute or read an amount give back: a `number` (default), or the
exact decimal `text`, of any size.

#### Example

```ts
const exact: AmountResultKind = 'text';
```

***

### AmountValue

> **AmountValue**\<`Kind`\> = `Kind` *extends* `"text"` ? `string` : `number`

The value an amount function gives back for an [AmountResultKind](/malagasy-docs/docs/reference/js/ariary/#amountresultkind): `string` for `text`,
otherwise `number`.

#### Type Parameters

##### Kind

`Kind` *extends* [`AmountResultKind`](/malagasy-docs/docs/reference/js/ariary/#amountresultkind)

#### Example

```ts
const digits: AmountValue<'text'> = '1500.5';
```

***

### AriaryCurrencyDisplay

> **AriaryCurrencyDisplay** = `"symbol"` \| `"code"`

How the currency is shown: `symbol` (default, `Ar`) or the ISO 4217 `code`
(`MGA`; `MGF` for old francs).

#### Example

```ts
const display: AriaryCurrencyDisplay = 'code';
```

***

### AriaryDecimal

> **AriaryDecimal** = `"comma"` \| `"dot"`

Decimal separator used by [formatAriary](/malagasy-docs/docs/reference/js/ariary/#formatariary) and the parsers: `comma` (default) or `dot`.

***

### AriaryGrouping

> **AriaryGrouping** = `"space"` \| `"dot"` \| `"comma"` \| `"none"`

Thousand separator used by [formatAriary](/malagasy-docs/docs/reference/js/ariary/#formatariary): `space` (default), `dot`, `comma` or `none`.

***

### AriarySymbolPosition

> **AriarySymbolPosition** = `"before"` \| `"after"`

Where the currency symbol goes: `after` (default, `1 500 Ar`) or `before` (`Ar 1 500`).

#### Example

```ts
const position: AriarySymbolPosition = 'after';
```

***

### ErrorCode

> **ErrorCode** = `"INVALID_TYPE"` \| `"OUT_OF_RANGE"` \| `"INVALID_FORMAT"` \| `"UNKNOWN_OPERATOR"` \| `"PRECISION_LOSS"`

Error code shared by every malagasy-intl language port.

- `INVALID_TYPE`: The input is not of the accepted type (for example a string or a non-integer where an integer is expected).
- `OUT_OF_RANGE`: The input has the right type but lies outside the supported range.
- `INVALID_FORMAT`: The input text cannot be read as a value of this module (wrong characters or wrong length).
- `UNKNOWN_OPERATOR`: The phone number is well formed but its operator code is not assigned to an operator.
- `PRECISION_LOSS`: The value is exact in the text but the port's number type cannot hold it exactly; ask for the exact text instead.

***

### MessageLocale

> **MessageLocale** = `"en"` \| `"fr"`

Languages of the messages meant for end users.

***

### SafeParseResult

> **SafeParseResult**\<`T`\> = \{ `data`: `T`; `success`: `true`; \} \| \{ `error`: [`MalagasyIntlError`](/malagasy-docs/docs/reference/js/ariary/#malagasyintlerror); `success`: `false`; \}

Outcome of a `safeParse…` function: the value, or the error that would have been thrown.

#### Type Parameters

##### T

`T`

#### Example

```ts
const result = safeParsePhone(input);
if (result.success) console.log(result.data);
else console.log(result.error.code);
```

## Variables

### SPEC\_VERSION

> `const` **SPEC\_VERSION**: `"0.16.0"` = `'0.16.0'`

Version of the shared spec this code was generated from.

## Functions

### ariaryToFmg()

> **ariaryToFmg**\<`Kind`\>(`amount`, `options?`): [`AmountValue`](/malagasy-docs/docs/reference/js/ariary/#amountvalue)\<`Kind`\>

Converts ariary to old Malagasy francs (FMG): 1 Ar = 5 FMG, exactly in decimal.

#### Type Parameters

##### Kind

`Kind` *extends* [`AmountResultKind`](/malagasy-docs/docs/reference/js/ariary/#amountresultkind) = `"number"`

#### Parameters

##### amount

`string` \| `number` \| `bigint`

Ariary from 0 up, whole or decimal, as a number, a `bigint` or decimal text.

##### options?

Optional `as`: `number` (default) or `text` for the exact digits.

###### as?

`Kind`

#### Returns

[`AmountValue`](/malagasy-docs/docs/reference/js/ariary/#amountvalue)\<`Kind`\>

The amount in francs: `0.07` → `0.35`, never `0.35000000000000003`.

#### Throws

[MalagasyIntlError](/malagasy-docs/docs/reference/js/ariary/#malagasyintlerror) as [fmgToAriary](/malagasy-docs/docs/reference/js/ariary/#fmgtoariary).

#### Example

```ts
ariaryToFmg(1500); // 7500
```

***

### describeError()

> **describeError**(`error`, `locale?`): `string`

A message for the end user of a form, in their language, for an error code or an error.

#### Parameters

##### error

[`ErrorCode`](/malagasy-docs/docs/reference/js/ariary/#errorcode) \| \{ `code`: [`ErrorCode`](/malagasy-docs/docs/reference/js/ariary/#errorcode); \}

A [MalagasyIntlError](/malagasy-docs/docs/reference/js/ariary/#malagasyintlerror) or its [ErrorCode](/malagasy-docs/docs/reference/js/ariary/#errorcode).

##### locale?

[`MessageLocale`](/malagasy-docs/docs/reference/js/ariary/#messagelocale) = `'en'`

`en` (default) or `fr`.

#### Returns

`string`

A short sentence that fits next to a field.

#### Example

```ts
describeError('INVALID_FORMAT', 'fr'); // "Cette valeur n'est pas écrite dans un format lisible."
```

***

### fmgToAriary()

> **fmgToAriary**\<`Kind`\>(`francs`, `options?`): [`AmountValue`](/malagasy-docs/docs/reference/js/ariary/#amountvalue)\<`Kind`\>

Converts old Malagasy francs (FMG) to ariary: 5 FMG = 1 Ar, exactly in decimal.

#### Type Parameters

##### Kind

`Kind` *extends* [`AmountResultKind`](/malagasy-docs/docs/reference/js/ariary/#amountresultkind) = `"number"`

#### Parameters

##### francs

`string` \| `number` \| `bigint`

Francs from 0 up, whole or decimal, as a number, a `bigint` or decimal text.

##### options?

Optional `as`: `number` (default) or `text` for the exact digits.

###### as?

`Kind`

#### Returns

[`AmountValue`](/malagasy-docs/docs/reference/js/ariary/#amountvalue)\<`Kind`\>

The amount in ariary: `7501` → `1500.2`.

#### Throws

[MalagasyIntlError](/malagasy-docs/docs/reference/js/ariary/#malagasyintlerror) `INVALID_TYPE` for a value that is not a finite number or text,
  `INVALID_FORMAT` for text that is not plain decimal, `OUT_OF_RANGE` for a negative number,
  `PRECISION_LOSS` when a number cannot hold the result exactly.

#### Example

```ts
fmgToAriary(7500); // 1500
fmgToAriary(7501); // 1500.2
```

***

### formatAmountInput()

> **formatAmountInput**(`text`, `options?`): `string`

Formats the text of an amount field as the user types it: digits grouped by thousands, the
decimal separator kept, everything else dropped. It never throws a format error, so it can run
on every keystroke.

#### Parameters

##### text

`string`

What has been typed so far.

##### options?

[`AriarySeparatorOptions`](/malagasy-docs/docs/reference/js/ariary/#ariaryseparatoroptions) = `{}`

Optional `grouping` and `decimal`, as for [formatAriary](/malagasy-docs/docs/reference/js/ariary/#formatariary).

#### Returns

`string`

The text to show in the field, `''` when nothing usable was typed.

#### Throws

[MalagasyIntlError](/malagasy-docs/docs/reference/js/ariary/#malagasyintlerror) `INVALID_TYPE` for options that do not exist or are not allowed.

#### Example

```ts
formatAmountInput('1500'); // '1 500'
formatAmountInput('1500,'); // '1 500,'
formatAmountInput('Ar 1500,5'); // '1 500,5'
```

***

### formatAriary()

> **formatAriary**(`amount`, `options?`): `string`

Writes an Ariary amount the Malagasy way: digits grouped by no-break spaces, then the symbol `Ar`.

#### Parameters

##### amount

`string` \| `number` \| `bigint`

Ariary from 0 to `Number.MAX_SAFE_INTEGER` (negative amounts too), whole or
  decimal, a `bigint`, or decimal text such as `'1500.25'`, written exactly.

##### options?

[`AriaryFormatOptions`](/malagasy-docs/docs/reference/js/ariary/#ariaryformatoptions) = `{}`

Optional `grouping` (`space`, `dot` or `comma`), `decimal` (`comma` or `dot`),
  `symbolPosition` (`after` or `before`) and `currencyDisplay` (`symbol` or `code`). The defaults are the Malagasy way.

#### Returns

`string`

The formatted amount, e.g. `1 500 Ar` or `1 500,5 Ar` (the spaces are U+00A0).

#### Throws

[MalagasyIntlError](/malagasy-docs/docs/reference/js/ariary/#malagasyintlerror) `INVALID_TYPE` for a value that is not a finite number or text, or
  unknown options; `INVALID_FORMAT` for text that is not plain decimal; `OUT_OF_RANGE` for a
  number outside 0 to `Number.MAX_SAFE_INTEGER`.

#### Example

```ts
formatAriary(1500); // '1 500 Ar'
formatAriary(1500, { grouping: 'dot', symbolPosition: 'before' }); // 'Ar 1.500'
formatAriary(1500.5); // '1 500,5 Ar'
formatAriary(1500, { currencyDisplay: 'code' }); // '1 500 MGA'
```

***

### formatFmg()

> **formatFmg**(`francs`, `options?`): `string`

Writes an amount in old Malagasy francs, with the same layout as [formatAriary](/malagasy-docs/docs/reference/js/ariary/#formatariary).

#### Parameters

##### francs

`string` \| `number` \| `bigint`

Francs from 0 to `Number.MAX_SAFE_INTEGER` (negative too), whole or decimal,
  a `bigint`, or decimal text.

##### options?

[`AriaryFormatOptions`](/malagasy-docs/docs/reference/js/ariary/#ariaryformatoptions) = `{}`

Same options as [formatAriary](/malagasy-docs/docs/reference/js/ariary/#formatariary).

#### Returns

`string`

The formatted amount, e.g. `7 500 Fmg`.

#### Throws

[MalagasyIntlError](/malagasy-docs/docs/reference/js/ariary/#malagasyintlerror) as [formatAriary](/malagasy-docs/docs/reference/js/ariary/#formatariary).

#### Example

```ts
formatFmg(7500); // '7 500 Fmg'
```

***

### parseAriary()

> **parseAriary**\<`Kind`\>(`text`, `options?`): [`AmountValue`](/malagasy-docs/docs/reference/js/ariary/#amountvalue)\<`Kind`\>

Reads an Ariary amount written in any common way.

#### Type Parameters

##### Kind

`Kind` *extends* [`AmountResultKind`](/malagasy-docs/docs/reference/js/ariary/#amountresultkind) = `"number"`

#### Parameters

##### text

`string`

An amount such as `Ar 1 500`, `1.500 Ar`, `MGA 1500` or `1 500,50`.

##### options?

[`AriarySeparatorOptions`](/malagasy-docs/docs/reference/js/ariary/#ariaryseparatoroptions) & `object` = `{}`

Optional `grouping` and `decimal`; see [AriaryParseOptions](/malagasy-docs/docs/reference/js/ariary/#ariaryparseoptions).

#### Returns

[`AmountValue`](/malagasy-docs/docs/reference/js/ariary/#amountvalue)\<`Kind`\>

The amount, whole or decimal.

#### Throws

[MalagasyIntlError](/malagasy-docs/docs/reference/js/ariary/#malagasyintlerror) `INVALID_TYPE` for non-strings or bad options, `INVALID_FORMAT` for text
  that is not an amount (signs, a dot as decimal point by default), `PRECISION_LOSS` when a
  number cannot hold the amount exactly (pass `{ as: 'text' }` for the exact digits).

#### Example

```ts
parseAriary('Ar 1 500'); // 1500
parseAriary('1.500 Ar'); // 1500
parseAriary('1 500,50 Ar'); // 1500.5
parseAriary('1,500.50', { grouping: 'comma', decimal: 'dot' }); // 1500.5
```

***

### safeAriaryToFmg()

> **safeAriaryToFmg**(...`args`): [`SafeParseResult`](/malagasy-docs/docs/reference/js/ariary/#safeparseresult)\<`string` \| `number`\>

Like [ariaryToFmg](/malagasy-docs/docs/reference/js/ariary/#ariarytofmg), but returns the error instead of throwing it.

#### Parameters

##### args

...\[`amount`: `string` \| `number` \| `bigint`, `options`: `object`\]

The arguments of [ariaryToFmg](/malagasy-docs/docs/reference/js/ariary/#ariarytofmg).

#### Returns

[`SafeParseResult`](/malagasy-docs/docs/reference/js/ariary/#safeparseresult)\<`string` \| `number`\>

`{ success: true, data }` or `{ success: false, error }`.

#### Example

```ts
safeAriaryToFmg(1500); // { success: true, data: 7500 }
safeAriaryToFmg(-1).success; // false
```

***

### safeFmgToAriary()

> **safeFmgToAriary**(...`args`): [`SafeParseResult`](/malagasy-docs/docs/reference/js/ariary/#safeparseresult)\<`string` \| `number`\>

Like [fmgToAriary](/malagasy-docs/docs/reference/js/ariary/#fmgtoariary), but returns the error instead of throwing it.

#### Parameters

##### args

...\[`francs`: `string` \| `number` \| `bigint`, `options`: `object`\]

The arguments of [fmgToAriary](/malagasy-docs/docs/reference/js/ariary/#fmgtoariary).

#### Returns

[`SafeParseResult`](/malagasy-docs/docs/reference/js/ariary/#safeparseresult)\<`string` \| `number`\>

`{ success: true, data }` or `{ success: false, error }`.

#### Example

```ts
safeFmgToAriary(7500); // { success: true, data: 1500 }
safeFmgToAriary(-5).success; // false
```

***

### safeFormatAriary()

> **safeFormatAriary**(...`args`): [`SafeParseResult`](/malagasy-docs/docs/reference/js/ariary/#safeparseresult)\<`string`\>

Like [formatAriary](/malagasy-docs/docs/reference/js/ariary/#formatariary), but returns the error instead of throwing it.

#### Parameters

##### args

...\[`amount`: `string` \| `number` \| `bigint`, `options`: [`AriaryFormatOptions`](/malagasy-docs/docs/reference/js/ariary/#ariaryformatoptions)\]

The arguments of [formatAriary](/malagasy-docs/docs/reference/js/ariary/#formatariary).

#### Returns

[`SafeParseResult`](/malagasy-docs/docs/reference/js/ariary/#safeparseresult)\<`string`\>

`{ success: true, data }` or `{ success: false, error }`.

#### Example

```ts
safeFormatAriary(1500); // { success: true, data: '1 500 Ar' }
safeFormatAriary('abc').success; // false
```

***

### safeFormatFmg()

> **safeFormatFmg**(...`args`): [`SafeParseResult`](/malagasy-docs/docs/reference/js/ariary/#safeparseresult)\<`string`\>

Like [formatFmg](/malagasy-docs/docs/reference/js/ariary/#formatfmg), but returns the error instead of throwing it.

#### Parameters

##### args

...\[`francs`: `string` \| `number` \| `bigint`, `options`: [`AriaryFormatOptions`](/malagasy-docs/docs/reference/js/ariary/#ariaryformatoptions)\]

The arguments of [formatFmg](/malagasy-docs/docs/reference/js/ariary/#formatfmg).

#### Returns

[`SafeParseResult`](/malagasy-docs/docs/reference/js/ariary/#safeparseresult)\<`string`\>

`{ success: true, data }` or `{ success: false, error }`.

#### Example

```ts
safeFormatFmg(7500); // { success: true, data: '7 500 Fmg' }
safeFormatFmg('abc').success; // false
```

***

### safeParseAriary()

> **safeParseAriary**(`text`, `options?`): [`SafeParseResult`](/malagasy-docs/docs/reference/js/ariary/#safeparseresult)\<`string` \| `number`\>

Reads an Ariary amount without throwing.

#### Parameters

##### text

`unknown`

An amount such as `Ar 1 500`, `1.500 Ar`, `MGA 1500` or `1 500,50`.

##### options?

[`AriaryParseOptions`](/malagasy-docs/docs/reference/js/ariary/#ariaryparseoptions) = `{}`

Optional `grouping` and `decimal`; see [AriaryParseOptions](/malagasy-docs/docs/reference/js/ariary/#ariaryparseoptions).

#### Returns

[`SafeParseResult`](/malagasy-docs/docs/reference/js/ariary/#safeparseresult)\<`string` \| `number`\>

`{ success: true, data }` with the amount, or `{ success: false, error }`.

#### Example

```ts
const result = safeParseAriary('1 500 Ar');
if (result.success) result.data; // 1500
```

***

### safeSpellAriary()

> **safeSpellAriary**(...`args`): [`SafeParseResult`](/malagasy-docs/docs/reference/js/ariary/#safeparseresult)\<`string`\>

Like [spellAriary](/malagasy-docs/docs/reference/js/ariary/#spellariary), but returns the error instead of throwing it.

#### Parameters

##### args

...\[`amount`: `string` \| `number` \| `bigint`, `options`: [`SpellOptions`](/malagasy-docs/docs/reference/js/number-words/#spelloptions)\]

The arguments of [spellAriary](/malagasy-docs/docs/reference/js/ariary/#spellariary).

#### Returns

[`SafeParseResult`](/malagasy-docs/docs/reference/js/ariary/#safeparseresult)\<`string`\>

`{ success: true, data }` or `{ success: false, error }`.

#### Example

```ts
safeSpellAriary(1500); // { success: true, data: 'dimanjato sy arivo ariary' }
safeSpellAriary(-1).success; // false
```

***

### spellAriary()

> **spellAriary**(`amount`, `options?`): `string`

Writes an Ariary amount in Malagasy words.

#### Parameters

##### amount

`string` \| `number` \| `bigint`

Ariary from 0 to `Number.MAX_SAFE_INTEGER`, whole or decimal, a `bigint`, or
  plain decimal text such as `'1500.25'`, read exactly. Text is checked by `spell` (words
  rule 13); a number by the Ariary range.

##### options?

[`SpellOptions`](/malagasy-docs/docs/reference/js/number-words/#spelloptions) = `{}`

The words `system`: `standard` (default) or `traditional`.

#### Returns

`string`

The amount in words followed by `ariary`; decimals follow `faingo`.

#### Throws

[MalagasyIntlError](/malagasy-docs/docs/reference/js/ariary/#malagasyintlerror) `INVALID_TYPE`, `INVALID_FORMAT` (text) or `OUT_OF_RANGE`.

#### Example

```ts
spellAriary(1500); // 'dimanjato sy arivo ariary'
spellAriary(1500.5); // 'dimanjato sy arivo faingo dimy ariary'
```

***

### tryAriaryToFmg()

> **tryAriaryToFmg**(...`args`): `string` \| `number` \| `undefined`

Like [ariaryToFmg](/malagasy-docs/docs/reference/js/ariary/#ariarytofmg), but returns `undefined` instead of throwing.

#### Parameters

##### args

...\[`amount`: `string` \| `number` \| `bigint`, `options`: `object`\]

The arguments of [ariaryToFmg](/malagasy-docs/docs/reference/js/ariary/#ariarytofmg).

#### Returns

`string` \| `number` \| `undefined`

The value, or `undefined`.

#### Example

```ts
tryAriaryToFmg(1500); // 7500
tryAriaryToFmg(-1); // undefined
```

***

### tryFmgToAriary()

> **tryFmgToAriary**(...`args`): `string` \| `number` \| `undefined`

Like [fmgToAriary](/malagasy-docs/docs/reference/js/ariary/#fmgtoariary), but returns `undefined` instead of throwing.

#### Parameters

##### args

...\[`francs`: `string` \| `number` \| `bigint`, `options`: `object`\]

The arguments of [fmgToAriary](/malagasy-docs/docs/reference/js/ariary/#fmgtoariary).

#### Returns

`string` \| `number` \| `undefined`

The value, or `undefined`.

#### Example

```ts
tryFmgToAriary(7500); // 1500
tryFmgToAriary(-5); // undefined
```

***

### tryFormatAriary()

> **tryFormatAriary**(...`args`): `string` \| `undefined`

Like [formatAriary](/malagasy-docs/docs/reference/js/ariary/#formatariary), but returns `undefined` instead of throwing.

#### Parameters

##### args

...\[`amount`: `string` \| `number` \| `bigint`, `options`: [`AriaryFormatOptions`](/malagasy-docs/docs/reference/js/ariary/#ariaryformatoptions)\]

The arguments of [formatAriary](/malagasy-docs/docs/reference/js/ariary/#formatariary).

#### Returns

`string` \| `undefined`

The value, or `undefined`.

#### Example

```ts
tryFormatAriary(1500); // '1 500 Ar'
tryFormatAriary('abc'); // undefined
```

***

### tryFormatFmg()

> **tryFormatFmg**(...`args`): `string` \| `undefined`

Like [formatFmg](/malagasy-docs/docs/reference/js/ariary/#formatfmg), but returns `undefined` instead of throwing.

#### Parameters

##### args

...\[`francs`: `string` \| `number` \| `bigint`, `options`: [`AriaryFormatOptions`](/malagasy-docs/docs/reference/js/ariary/#ariaryformatoptions)\]

The arguments of [formatFmg](/malagasy-docs/docs/reference/js/ariary/#formatfmg).

#### Returns

`string` \| `undefined`

The value, or `undefined`.

#### Example

```ts
tryFormatFmg(7500); // '7 500 Fmg'
tryFormatFmg('abc'); // undefined
```

***

### tryParseAriary()

> **tryParseAriary**(`text`, `options?`): `string` \| `number` \| `undefined`

Reads an Ariary amount, or gives `undefined` instead of throwing.

Use [safeParseAriary](/malagasy-docs/docs/reference/js/ariary/#safeparseariary) when you need to know why the text was rejected.

#### Parameters

##### text

`unknown`

An amount such as `Ar 1 500`, `1.500 Ar`, `MGA 1500` or `1 500,50`.

##### options?

[`AriaryParseOptions`](/malagasy-docs/docs/reference/js/ariary/#ariaryparseoptions) = `{}`

Optional `grouping` and `decimal`; see [AriaryParseOptions](/malagasy-docs/docs/reference/js/ariary/#ariaryparseoptions).

#### Returns

`string` \| `number` \| `undefined`

The amount, or `undefined` when [parseAriary](/malagasy-docs/docs/reference/js/ariary/#parseariary) would throw.

#### Example

```ts
tryParseAriary('1.500 Ar'); // 1500
tryParseAriary('1.5'); // undefined
```

***

### trySpellAriary()

> **trySpellAriary**(...`args`): `string` \| `undefined`

Like [spellAriary](/malagasy-docs/docs/reference/js/ariary/#spellariary), but returns `undefined` instead of throwing.

#### Parameters

##### args

...\[`amount`: `string` \| `number` \| `bigint`, `options`: [`SpellOptions`](/malagasy-docs/docs/reference/js/number-words/#spelloptions)\]

The arguments of [spellAriary](/malagasy-docs/docs/reference/js/ariary/#spellariary).

#### Returns

`string` \| `undefined`

The value, or `undefined`.

#### Example

```ts
trySpellAriary(1500); // 'dimanjato sy arivo ariary'
trySpellAriary(-1); // undefined
```

## References

### NumberSystem

Re-exports [NumberSystem](/malagasy-docs/docs/reference/js/number-words/#numbersystem)

***

### SpellOptions

Re-exports [SpellOptions](/malagasy-docs/docs/reference/js/number-words/#spelloptions)
