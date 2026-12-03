---
editUrl: false
next: false
prev: false
title: "phone-number"
---

Madagascar (+261) phone numbers, mobile and fixed. Part of malagasy-intl by Mdgascar.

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

> **new MalagasyIntlError**(`code`, `message`): [`MalagasyIntlError`](/malagasy-docs/docs/reference/js/phone-number/#malagasyintlerror)

Creates an error with a shared spec code.

###### Parameters

###### code

[`ErrorCode`](/malagasy-docs/docs/reference/js/phone-number/#errorcode)

Shared spec error code.

###### message

`string`

Human-readable explanation, in English.

###### Returns

[`MalagasyIntlError`](/malagasy-docs/docs/reference/js/phone-number/#malagasyintlerror)

###### Overrides

`Error.constructor`

#### Properties

##### code

> `readonly` **code**: [`ErrorCode`](/malagasy-docs/docs/reference/js/phone-number/#errorcode)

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

### PhoneArea

The town of a geographic fixed number, as the national numbering plan lists it.

#### Example

```ts
const area: PhoneArea = { name: 'Toamasina', province: 'Toamasina' };
```

#### Properties

##### name

> `readonly` **name**: `string`

Town, e.g. `Toamasina`.

##### province

> `readonly` **province**: `string`

Former province, e.g. `Toamasina`.

***

### PhoneNumber

A Malagasy phone number, mobile or fixed, that passed validation. Create it with [parsePhone](/malagasy-docs/docs/reference/js/phone-number/#parsephone).

#### Example

```ts
const phone: PhoneNumber = parsePhone('034 12 345 67');
phone.e164; // '+261341234567'
```

#### Properties

##### \[phoneNumberBrand\]

> `readonly` **\[phoneNumberBrand\]**: `true`

Marks values that went through validation; it does not exist at runtime.

##### area

> `readonly` **area**: [`PhoneArea`](/malagasy-docs/docs/reference/js/phone-number/#phonearea) \| `null`

The town of a geographic fixed number, or `null` (mobile, VSAT, or an unlisted town).

##### e164

> `readonly` **e164**: `string`

The number in E.164 form, for storage and APIs: `+261341234567`.

##### nationalNumber

> `readonly` **nationalNumber**: `string`

The 9 digits after the country code: `341234567`.

##### operator

> `readonly` **operator**: [`OperatorId`](/malagasy-docs/docs/reference/js/phone-number/#operatorid)

The operator that holds the number's prefix.

##### type

> `readonly` **type**: [`PhoneLineType`](/malagasy-docs/docs/reference/js/phone-number/#phonelinetype)

`mobile` or `fixed`.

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

### OperatorId

> **OperatorId** = `"orange"` \| `"airtel"` \| `"yas"` \| `"blueline"` \| `"gulfsat"`

Identifier of a Malagasy telephone operator.

***

### PhoneLineType

> **PhoneLineType** = `"mobile"` \| `"fixed"`

What kind of line a number reaches: `mobile` (codes 3x) or `fixed` (codes 2x).

#### Example

```ts
const type: PhoneLineType = 'fixed';
```

***

### PhoneNumberFormat

> **PhoneNumberFormat** = `"e164"` \| `"international"` \| `"national"`

How [formatPhone](/malagasy-docs/docs/reference/js/phone-number/#formatphone) writes a number.

- `e164`: `+261341234567`
- `international`: `+261 34 12 345 67`
- `national`: `034 12 345 67`

#### Example

```ts
const format: PhoneNumberFormat = 'national';
```

***

### SafeParseResult

> **SafeParseResult**\<`T`\> = \{ `data`: `T`; `success`: `true`; \} \| \{ `error`: [`MalagasyIntlError`](/malagasy-docs/docs/reference/js/phone-number/#malagasyintlerror); `success`: `false`; \}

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

### OPERATOR\_NAMES

> `const` **OPERATOR\_NAMES**: `object`

Display name of each operator, by [OperatorId](/malagasy-docs/docs/reference/js/phone-number/#operatorid).

#### Type Declaration

##### airtel

> `readonly` **airtel**: `"Airtel Madagascar"` = `'Airtel Madagascar'`

##### blueline

> `readonly` **blueline**: `"Blueline"` = `'Blueline'`

##### gulfsat

> `readonly` **gulfsat**: `"Gulfsat Madagascar"` = `'Gulfsat Madagascar'`

##### orange

> `readonly` **orange**: `"Orange Madagascar"` = `'Orange Madagascar'`

##### yas

> `readonly` **yas**: `"Yas Madagascar"` = `'Yas Madagascar'`

#### Example

```ts
OPERATOR_NAMES[parsePhone('034 12 345 67').operator]; // 'Yas Madagascar'
```

***

### SPEC\_VERSION

> `const` **SPEC\_VERSION**: `"0.16.0"` = `'0.16.0'`

Version of the shared spec this code was generated from.

## Functions

### describeError()

> **describeError**(`error`, `locale?`): `string`

A message for the end user of a form, in their language, for an error code or an error.

#### Parameters

##### error

[`ErrorCode`](/malagasy-docs/docs/reference/js/phone-number/#errorcode) \| \{ `code`: [`ErrorCode`](/malagasy-docs/docs/reference/js/phone-number/#errorcode); \}

A [MalagasyIntlError](/malagasy-docs/docs/reference/js/phone-number/#malagasyintlerror) or its [ErrorCode](/malagasy-docs/docs/reference/js/phone-number/#errorcode).

##### locale?

[`MessageLocale`](/malagasy-docs/docs/reference/js/phone-number/#messagelocale) = `'en'`

`en` (default) or `fr`.

#### Returns

`string`

A short sentence that fits next to a field.

#### Example

```ts
describeError('INVALID_FORMAT', 'fr'); // "Cette valeur n'est pas écrite dans un format lisible."
```

***

### formatPhone()

> **formatPhone**(`input`, `format`): `string`

Writes a Malagasy phone number, mobile or fixed, in a standard form.

#### Parameters

##### input

`string` \| `number` \| [`PhoneNumber`](/malagasy-docs/docs/reference/js/phone-number/#phonenumber)

The number in any spelling accepted by [parsePhone](/malagasy-docs/docs/reference/js/phone-number/#parsephone).

##### format

[`PhoneNumberFormat`](/malagasy-docs/docs/reference/js/phone-number/#phonenumberformat)

`'e164'`, `'international'` or `'national'`.

#### Returns

`string`

The formatted number.

#### Throws

[MalagasyIntlError](/malagasy-docs/docs/reference/js/phone-number/#malagasyintlerror) `INVALID_TYPE` for an unknown format, plus every error of
  [parsePhone](/malagasy-docs/docs/reference/js/phone-number/#parsephone).

#### Example

```ts
formatPhone('+261341234567', 'national'); // '034 12 345 67'
formatPhone('034 12 345 67', 'international'); // '+261 34 12 345 67'
```

***

### formatPhoneInput()

> **formatPhoneInput**(`text`): `string`

Formats the text of a phone field as the user types it: digits grouped the way
[formatPhone](/malagasy-docs/docs/reference/js/phone-number/#formatphone) writes them, everything else dropped. It never throws and never checks the
operator, so it can run on every keystroke.

#### Parameters

##### text

`string`

What has been typed so far.

#### Returns

`string`

The text to show in the field, `''` when nothing usable was typed.

#### Example

```ts
formatPhoneInput('0341234'); // '034 12 34'
formatPhoneInput('+261341'); // '+261 34 1'
```

***

### isValidPhone()

> **isValidPhone**(`input`): `boolean`

Tells whether the input is a valid Malagasy phone number, mobile or fixed. Never throws.

#### Parameters

##### input

`unknown`

Any value.

#### Returns

`boolean`

`true` when [parsePhone](/malagasy-docs/docs/reference/js/phone-number/#parsephone) would succeed.

#### Example

```ts
isValidPhone('034 12 345 67'); // true
isValidPhone('031 12 345 67'); // false
```

***

### parsePhone()

> **parsePhone**(`input`): [`PhoneNumber`](/malagasy-docs/docs/reference/js/phone-number/#phonenumber)

Reads a Malagasy phone number, mobile or fixed, written in any common way.

Accepts `034 12 345 67`, `+261 34 12 345 67`, `00261…`, `261…` and `34 12 345 67`;
spaces, dashes, dots and parentheses are ignored.

#### Parameters

##### input

`string` \| `number` \| [`PhoneNumber`](/malagasy-docs/docs/reference/js/phone-number/#phonenumber)

The number as typed by a user.

#### Returns

[`PhoneNumber`](/malagasy-docs/docs/reference/js/phone-number/#phonenumber)

The validated [PhoneNumber](/malagasy-docs/docs/reference/js/phone-number/#phonenumber).

#### Throws

[MalagasyIntlError](/malagasy-docs/docs/reference/js/phone-number/#malagasyintlerror) `INVALID_TYPE` for anything but text or a whole number, `INVALID_FORMAT` for text that is
  not a Malagasy number, `UNKNOWN_OPERATOR` for an unassigned prefix.

#### Example

```ts
parsePhone('034 12 345 67');
// { e164: '+261341234567', nationalNumber: '341234567', operator: 'yas', type: 'mobile', area: null }
parsePhone('020 53 123 45').area; // { name: 'Toamasina', province: 'Toamasina' }
```

***

### safeFormatPhone()

> **safeFormatPhone**(...`args`): [`SafeParseResult`](/malagasy-docs/docs/reference/js/phone-number/#safeparseresult)\<`string`\>

Like [formatPhone](/malagasy-docs/docs/reference/js/phone-number/#formatphone), but returns the error instead of throwing it.

#### Parameters

##### args

...\[`input`: `string` \| `number` \| [`PhoneNumber`](/malagasy-docs/docs/reference/js/phone-number/#phonenumber), `format`: [`PhoneNumberFormat`](/malagasy-docs/docs/reference/js/phone-number/#phonenumberformat)\]

The arguments of [formatPhone](/malagasy-docs/docs/reference/js/phone-number/#formatphone).

#### Returns

[`SafeParseResult`](/malagasy-docs/docs/reference/js/phone-number/#safeparseresult)\<`string`\>

`{ success: true, data }` or `{ success: false, error }`.

#### Example

```ts
safeFormatPhone('0341234567', 'international'); // { success: true, data: '+261 34 12 345 67' }
safeFormatPhone('031 12 345 67', 'national').success; // false
```

***

### safeParsePhone()

> **safeParsePhone**(`input`): [`SafeParseResult`](/malagasy-docs/docs/reference/js/phone-number/#safeparseresult)\<[`PhoneNumber`](/malagasy-docs/docs/reference/js/phone-number/#phonenumber)\>

Reads a Malagasy phone number, mobile or fixed, without throwing.

#### Parameters

##### input

`unknown`

The number as typed by a user, in any accepted spelling.

#### Returns

[`SafeParseResult`](/malagasy-docs/docs/reference/js/phone-number/#safeparseresult)\<[`PhoneNumber`](/malagasy-docs/docs/reference/js/phone-number/#phonenumber)\>

`{ success: true, data }` with the [PhoneNumber](/malagasy-docs/docs/reference/js/phone-number/#phonenumber), or `{ success: false, error }`.

#### Example

```ts
const result = safeParsePhone('+261 34 12 345 67');
if (result.success) result.data.operator; // 'yas'
```

***

### tryFormatPhone()

> **tryFormatPhone**(...`args`): `string` \| `undefined`

Like [formatPhone](/malagasy-docs/docs/reference/js/phone-number/#formatphone), but returns `undefined` instead of throwing.

#### Parameters

##### args

...\[`input`: `string` \| `number` \| [`PhoneNumber`](/malagasy-docs/docs/reference/js/phone-number/#phonenumber), `format`: [`PhoneNumberFormat`](/malagasy-docs/docs/reference/js/phone-number/#phonenumberformat)\]

The arguments of [formatPhone](/malagasy-docs/docs/reference/js/phone-number/#formatphone).

#### Returns

`string` \| `undefined`

The value, or `undefined`.

#### Example

```ts
tryFormatPhone('0341234567', 'international'); // '+261 34 12 345 67'
tryFormatPhone('031 12 345 67', 'national'); // undefined
```

***

### tryParsePhone()

> **tryParsePhone**(`input`): [`PhoneNumber`](/malagasy-docs/docs/reference/js/phone-number/#phonenumber) \| `undefined`

Reads a Malagasy phone number, or gives `undefined` instead of throwing.

Use [safeParsePhone](/malagasy-docs/docs/reference/js/phone-number/#safeparsephone) when you need to know why the input was rejected.

#### Parameters

##### input

`unknown`

The number as typed by a user, in any accepted spelling.

#### Returns

[`PhoneNumber`](/malagasy-docs/docs/reference/js/phone-number/#phonenumber) \| `undefined`

The [PhoneNumber](/malagasy-docs/docs/reference/js/phone-number/#phonenumber), or `undefined` when [parsePhone](/malagasy-docs/docs/reference/js/phone-number/#parsephone) would throw.

#### Example

```ts
tryParsePhone('034 12 345 67')?.operator; // 'yas'
tryParsePhone('031 12 345 67'); // undefined
```
