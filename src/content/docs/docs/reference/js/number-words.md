---
editUrl: false
next: false
prev: false
title: "number-words"
---

Malagasy number words. Part of malagasy-intl by Mdgascar.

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

> **new MalagasyIntlError**(`code`, `message`): [`MalagasyIntlError`](/malagasy-docs/docs/reference/js/number-words/#malagasyintlerror)

Creates an error with a shared spec code.

###### Parameters

###### code

[`ErrorCode`](/malagasy-docs/docs/reference/js/number-words/#errorcode)

Shared spec error code.

###### message

`string`

Human-readable explanation, in English.

###### Returns

[`MalagasyIntlError`](/malagasy-docs/docs/reference/js/number-words/#malagasyintlerror)

###### Overrides

`Error.constructor`

#### Properties

##### code

> `readonly` **code**: [`ErrorCode`](/malagasy-docs/docs/reference/js/number-words/#errorcode)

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

### ParseWordsOptions

Options for [parseWords](/malagasy-docs/docs/reference/js/number-words/#parsewords).

#### Example

```ts
const options: ParseWordsOptions = { as: 'text' };
```

#### Properties

##### as?

> `readonly` `optional` **as?**: [`ParseResultKind`](/malagasy-docs/docs/reference/js/number-words/#parseresultkind)

`number` (default), or `text` for the exact decimal digits of any size.

***

### SpellOptions

Options for [spell](/malagasy-docs/docs/reference/js/number-words/#spell) and [spellOrdinal](/malagasy-docs/docs/reference/js/number-words/#spellordinal).

#### Example

```ts
const options: SpellOptions = { system: 'traditional' };
```

#### Properties

##### system?

> `readonly` `optional` **system?**: [`NumberSystem`](/malagasy-docs/docs/reference/js/number-words/#numbersystem)

`standard` (default) or `traditional`.

## Type Aliases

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

### NumberSystem

> **NumberSystem** = `"standard"` \| `"traditional"`

How large numbers are named: `standard` (default; `telopolo tapitrisa` for 30 000 000) or
`traditional`, with one name per power of ten (`telo safatsiroa`).

#### Example

```ts
const system: NumberSystem = 'traditional';
```

***

### ParsedValue

> **ParsedValue**\<`Kind`\> = `Kind` *extends* `"text"` ? `string` : `number`

The value a reader gives back for a [ParseResultKind](/malagasy-docs/docs/reference/js/number-words/#parseresultkind): `string` for `text`, otherwise
`number`.

#### Type Parameters

##### Kind

`Kind` *extends* [`ParseResultKind`](/malagasy-docs/docs/reference/js/number-words/#parseresultkind)

#### Example

```ts
const digits: ParsedValue<'text'> = '2000';
```

***

### ParseResultKind

> **ParseResultKind** = `"number"` \| `"text"`

What [parseWords](/malagasy-docs/docs/reference/js/number-words/#parsewords) gives back: a `number` (default), or the exact decimal `text`.

#### Example

```ts
const exact: ParseResultKind = 'text';
```

***

### SafeParseResult

> **SafeParseResult**\<`T`\> = \{ `data`: `T`; `success`: `true`; \} \| \{ `error`: [`MalagasyIntlError`](/malagasy-docs/docs/reference/js/number-words/#malagasyintlerror); `success`: `false`; \}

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

### describeError()

> **describeError**(`error`, `locale?`): `string`

A message for the end user of a form, in their language, for an error code or an error.

#### Parameters

##### error

[`ErrorCode`](/malagasy-docs/docs/reference/js/number-words/#errorcode) \| \{ `code`: [`ErrorCode`](/malagasy-docs/docs/reference/js/number-words/#errorcode); \}

A [MalagasyIntlError](/malagasy-docs/docs/reference/js/number-words/#malagasyintlerror) or its [ErrorCode](/malagasy-docs/docs/reference/js/number-words/#errorcode).

##### locale?

[`MessageLocale`](/malagasy-docs/docs/reference/js/number-words/#messagelocale) = `'en'`

`en` (default) or `fr`.

#### Returns

`string`

A short sentence that fits next to a field.

#### Example

```ts
describeError('INVALID_FORMAT', 'fr'); // "Cette valeur n'est pas écrite dans un format lisible."
```

***

### parseOrdinal()

> **parseOrdinal**\<`Kind`\>(`text`, `options?`): [`ParsedValue`](/malagasy-docs/docs/reference/js/number-words/#parsedvalue)\<`Kind`\>

Reads an ordinal back into a number: the exact inverse of [spellOrdinal](/malagasy-docs/docs/reference/js/number-words/#spellordinal).

#### Type Parameters

##### Kind

`Kind` *extends* [`ParseResultKind`](/malagasy-docs/docs/reference/js/number-words/#parseresultkind) = `"number"`

#### Parameters

##### text

`string`

An ordinal as [spellOrdinal](/malagasy-docs/docs/reference/js/number-words/#spellordinal) writes it, in either system. Case and spacing
  do not matter.

##### options?

Optional `as`: `number` (default) or `text` for the exact digits.

###### as?

`Kind`

#### Returns

[`ParsedValue`](/malagasy-docs/docs/reference/js/number-words/#parsedvalue)\<`Kind`\>

The number, or its digits as text with `{ as: 'text' }`.

#### Throws

[MalagasyIntlError](/malagasy-docs/docs/reference/js/number-words/#malagasyintlerror) `INVALID_TYPE` for non-strings or bad options,
  `INVALID_FORMAT` for anything spellOrdinal does not write, `PRECISION_LOSS` when a number
  cannot hold the value exactly.

#### Example

```ts
parseOrdinal('fahatelo'); // 3
parseOrdinal('voalohany'); // 1
parseOrdinal('fahiraika amby roapolo'); // 21
```

***

### parseWords()

> **parseWords**\<`Kind`\>(`text`, `options?`): [`ParsedValue`](/malagasy-docs/docs/reference/js/number-words/#parsedvalue)\<`Kind`\>

Reads Malagasy number words back into a number: the exact inverse of [spell](/malagasy-docs/docs/reference/js/number-words/#spell).

#### Type Parameters

##### Kind

`Kind` *extends* [`ParseResultKind`](/malagasy-docs/docs/reference/js/number-words/#parseresultkind) = `"number"`

#### Parameters

##### text

`string`

Words as [spell](/malagasy-docs/docs/reference/js/number-words/#spell) writes them, in either system. Case, spacing, curly
  apostrophes and the older `ambin' ny` and `amby ny` do not matter.

##### options?

Optional `as`: `number` (default) or `text` for the exact decimal digits.

###### as?

`Kind`

#### Returns

[`ParsedValue`](/malagasy-docs/docs/reference/js/number-words/#parsedvalue)\<`Kind`\>

The number, or its digits as text with `{ as: 'text' }`.

#### Throws

[MalagasyIntlError](/malagasy-docs/docs/reference/js/number-words/#malagasyintlerror) `INVALID_TYPE` for non-strings or bad options, `INVALID_FORMAT` for
  anything spell does not write, `OUT_OF_RANGE` above 15 digits, `PRECISION_LOSS` when a number cannot hold the value exactly.

#### Example

```ts
parseWords('valo amby efapolo amby telonjato'); // 348
parseWords("telo faingo efatra ambin'ny folo"); // 3.14
parseWords('telo safatsiroa'); // 30000000
parseWords('iray lavitrisa lavitrisa', { as: 'text' }); // '1000000000000000000'
```

***

### safeParseOrdinal()

> **safeParseOrdinal**(`text`, `options?`): [`SafeParseResult`](/malagasy-docs/docs/reference/js/number-words/#safeparseresult)\<`string` \| `number`\>

Reads an ordinal such as `fahatelo` without throwing.

#### Parameters

##### text

`unknown`

An ordinal as [spellOrdinal](/malagasy-docs/docs/reference/js/number-words/#spellordinal) writes it, in either system, in any case and
  spacing.

##### options?

[`ParseWordsOptions`](/malagasy-docs/docs/reference/js/number-words/#parsewordsoptions) = `{}`

Optional `as`: `number` (default) or `text` for the exact digits.

#### Returns

[`SafeParseResult`](/malagasy-docs/docs/reference/js/number-words/#safeparseresult)\<`string` \| `number`\>

`{ success: true, data }` with the number or text, or `{ success: false, error }`.

#### Example

```ts
const result = safeParseOrdinal('fahatelo');
if (result.success) result.data; // 3
```

***

### safeParseWords()

> **safeParseWords**(`text`, `options?`): [`SafeParseResult`](/malagasy-docs/docs/reference/js/number-words/#safeparseresult)\<`string` \| `number`\>

Reads Malagasy number words without throwing.

#### Parameters

##### text

`unknown`

Words as [spell](/malagasy-docs/docs/reference/js/number-words/#spell) writes them, in either system, in any case and spacing.

##### options?

[`ParseWordsOptions`](/malagasy-docs/docs/reference/js/number-words/#parsewordsoptions) = `{}`

Optional `as`: `number` (default) or `text` for the exact digits.

#### Returns

[`SafeParseResult`](/malagasy-docs/docs/reference/js/number-words/#safeparseresult)\<`string` \| `number`\>

`{ success: true, data }` with the number or text, or `{ success: false, error }`.

#### Example

```ts
const result = safeParseWords('roa arivo');
if (result.success) result.data; // 2000
```

***

### safeSpell()

> **safeSpell**(...`args`): [`SafeParseResult`](/malagasy-docs/docs/reference/js/number-words/#safeparseresult)\<`string`\>

Like [spell](/malagasy-docs/docs/reference/js/number-words/#spell), but returns the error instead of throwing it.

#### Parameters

##### args

...\[`value`: `string` \| `number` \| `bigint`, `options`: [`SpellOptions`](/malagasy-docs/docs/reference/js/number-words/#spelloptions)\]

The arguments of [spell](/malagasy-docs/docs/reference/js/number-words/#spell).

#### Returns

[`SafeParseResult`](/malagasy-docs/docs/reference/js/number-words/#safeparseresult)\<`string`\>

`{ success: true, data }` or `{ success: false, error }`.

#### Example

```ts
safeSpell(21); // { success: true, data: 'iraika amby roapolo' }
safeSpell(-1).success; // false
```

***

### safeSpellOrdinal()

> **safeSpellOrdinal**(...`args`): [`SafeParseResult`](/malagasy-docs/docs/reference/js/number-words/#safeparseresult)\<`string`\>

Like [spellOrdinal](/malagasy-docs/docs/reference/js/number-words/#spellordinal), but returns the error instead of throwing it.

#### Parameters

##### args

...\[`value`: `string` \| `number` \| `bigint`, `options`: [`SpellOptions`](/malagasy-docs/docs/reference/js/number-words/#spelloptions)\]

The arguments of [spellOrdinal](/malagasy-docs/docs/reference/js/number-words/#spellordinal).

#### Returns

[`SafeParseResult`](/malagasy-docs/docs/reference/js/number-words/#safeparseresult)\<`string`\>

`{ success: true, data }` or `{ success: false, error }`.

#### Example

```ts
safeSpellOrdinal(3); // { success: true, data: 'fahatelo' }
safeSpellOrdinal(0).success; // false
```

***

### spell()

> **spell**(`value`, `options?`): `string`

Writes a number in Malagasy words, smallest part first, with `faingo` before the decimals.
[parseWords](/malagasy-docs/docs/reference/js/number-words/#parsewords) reads the words back.

#### Parameters

##### value

`string` \| `number` \| `bigint`

A number from 0 to `Number.MAX_SAFE_INTEGER`, whole or decimal, a `bigint`, or
  plain decimal text such as `'2000000000000000.9'`, read exactly (a number that large has already
  lost its decimals to floating point).

##### options?

[`SpellOptions`](/malagasy-docs/docs/reference/js/number-words/#spelloptions) = `{}`

Optional `system`: `standard` (default) or `traditional`, which names every
  power of ten (`telo safatsiroa` for 30 000 000).

#### Returns

`string`

The number in Malagasy words.

#### Throws

[MalagasyIntlError](/malagasy-docs/docs/reference/js/number-words/#malagasyintlerror) `INVALID_TYPE` if `value` is not a finite number or the options are
  unknown, `INVALID_FORMAT` for text that is not plain decimal (at most 100 characters),
  `OUT_OF_RANGE` if a number is negative or above `Number.MAX_SAFE_INTEGER`.

#### Example

```ts
spell(21); // 'iraika amby roapolo'
spell(2026); // 'enina amby roapolo sy roa arivo'
spell(3.14); // "telo faingo efatra ambin'ny folo"
spell(30_000_000, { system: 'traditional' }); // 'telo safatsiroa'
spell('2000000000000000.9'); // 'roa tapitrisa lavitrisa faingo sivy'
```

***

### spellOrdinal()

> **spellOrdinal**(`value`, `options?`): `string`

Writes the Malagasy ordinal of a whole number: `faha` before the cardinal words, `fah`
before a vowel, and `voalohany` for 1.

#### Parameters

##### value

`string` \| `number` \| `bigint`

A whole number from 1 to `Number.MAX_SAFE_INTEGER`, a `bigint`, or digit text
  such as `'1000000000000000000'`, read exactly.

##### options?

[`SpellOptions`](/malagasy-docs/docs/reference/js/number-words/#spelloptions) = `{}`

Optional `system`: `standard` (default) or `traditional`.

#### Returns

`string`

The ordinal: `3` → `'fahatelo'`.

#### Throws

[MalagasyIntlError](/malagasy-docs/docs/reference/js/number-words/#malagasyintlerror) `INVALID_TYPE` for a number with decimals, a value that is not a
  number or text, or unknown options; `INVALID_FORMAT` for text that is not digits;
  `OUT_OF_RANGE` below 1 or above `Number.MAX_SAFE_INTEGER`.

#### Example

```ts
spellOrdinal(1); // 'voalohany'
spellOrdinal(3); // 'fahatelo'
spellOrdinal(4); // 'fahefatra'
spellOrdinal(11); // "fahiraika ambin'ny folo"
spellOrdinal(1000); // 'faharivo'
```

***

### tryParseOrdinal()

> **tryParseOrdinal**(`text`, `options?`): `string` \| `number` \| `undefined`

Reads an ordinal, or gives `undefined` instead of throwing.

#### Parameters

##### text

`unknown`

An ordinal as [spellOrdinal](/malagasy-docs/docs/reference/js/number-words/#spellordinal) writes it.

##### options?

[`ParseWordsOptions`](/malagasy-docs/docs/reference/js/number-words/#parsewordsoptions) = `{}`

Optional `as`: `number` (default) or `text`.

#### Returns

`string` \| `number` \| `undefined`

The value, or `undefined` when [parseOrdinal](/malagasy-docs/docs/reference/js/number-words/#parseordinal) would throw.

#### Example

```ts
tryParseOrdinal('fahatelo'); // 3
tryParseOrdinal('telo'); // undefined
```

***

### tryParseWords()

> **tryParseWords**(`text`, `options?`): `string` \| `number` \| `undefined`

Reads Malagasy number words, or gives `undefined` instead of throwing.

#### Parameters

##### text

`unknown`

Words as [spell](/malagasy-docs/docs/reference/js/number-words/#spell) writes them.

##### options?

[`ParseWordsOptions`](/malagasy-docs/docs/reference/js/number-words/#parsewordsoptions) = `{}`

Optional `as`: `number` (default) or `text`.

#### Returns

`string` \| `number` \| `undefined`

The value, or `undefined` when [parseWords](/malagasy-docs/docs/reference/js/number-words/#parsewords) would throw.

#### Example

```ts
tryParseWords('roa arivo'); // 2000
tryParseWords('roa sy arivo sy'); // undefined
```

***

### trySpell()

> **trySpell**(...`args`): `string` \| `undefined`

Like [spell](/malagasy-docs/docs/reference/js/number-words/#spell), but returns `undefined` instead of throwing.

#### Parameters

##### args

...\[`value`: `string` \| `number` \| `bigint`, `options`: [`SpellOptions`](/malagasy-docs/docs/reference/js/number-words/#spelloptions)\]

The arguments of [spell](/malagasy-docs/docs/reference/js/number-words/#spell).

#### Returns

`string` \| `undefined`

The value, or `undefined`.

#### Example

```ts
trySpell(21); // 'iraika amby roapolo'
trySpell(-1); // undefined
```

***

### trySpellOrdinal()

> **trySpellOrdinal**(...`args`): `string` \| `undefined`

Like [spellOrdinal](/malagasy-docs/docs/reference/js/number-words/#spellordinal), but returns `undefined` instead of throwing.

#### Parameters

##### args

...\[`value`: `string` \| `number` \| `bigint`, `options`: [`SpellOptions`](/malagasy-docs/docs/reference/js/number-words/#spelloptions)\]

The arguments of [spellOrdinal](/malagasy-docs/docs/reference/js/number-words/#spellordinal).

#### Returns

`string` \| `undefined`

The value, or `undefined`.

#### Example

```ts
trySpellOrdinal(3); // 'fahatelo'
trySpellOrdinal(0); // undefined
```
