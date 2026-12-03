---
editUrl: false
next: false
prev: false
title: "date-time"
---

Malagasy dates and times: dates written and read in Malagasy, times said in words, month
and weekday names. Part of malagasy-intl by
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

> **new MalagasyIntlError**(`code`, `message`): [`MalagasyIntlError`](/malagasy-docs/docs/reference/js/date-time/#malagasyintlerror)

Creates an error with a shared spec code.

###### Parameters

###### code

[`ErrorCode`](/malagasy-docs/docs/reference/js/date-time/#errorcode)

Shared spec error code.

###### message

`string`

Human-readable explanation, in English.

###### Returns

[`MalagasyIntlError`](/malagasy-docs/docs/reference/js/date-time/#malagasyintlerror)

###### Overrides

`Error.constructor`

#### Properties

##### code

> `readonly` **code**: [`ErrorCode`](/malagasy-docs/docs/reference/js/date-time/#errorcode)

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

### CalendarDate

A calendar date: year 1–9999, month 1–12, day of the month.

#### Example

```ts
const independenceDay: CalendarDate = { year: 1960, month: 6, day: 26 };
```

#### Extended by

- [`CalendarDateTime`](/malagasy-docs/docs/reference/js/date-time/#calendardatetime)

#### Properties

##### day

> `readonly` **day**: `number`

Day of the month, 1 to 31.

##### month

> `readonly` **month**: `number`

Month, 1 (Janoary) to 12 (Desambra).

##### year

> `readonly` **year**: `number`

Year, 1 to 9999.

***

### CalendarDateTime

A date and a time of day: calendar fields plus hour and minute.

#### Example

```ts
const meeting: CalendarDateTime = { year: 2026, month: 11, day: 23, hour: 14, minute: 30 };
```

#### Extends

- [`CalendarDate`](/malagasy-docs/docs/reference/js/date-time/#calendardate)
- [`ClockTime`](/malagasy-docs/docs/reference/js/date-time/#clocktime)

#### Properties

##### day

> `readonly` **day**: `number`

Day of the month, 1 to 31.

###### Inherited from

[`CalendarDate`](/malagasy-docs/docs/reference/js/date-time/#calendardate).[`day`](/malagasy-docs/docs/reference/js/date-time/#calendardate)

##### hour

> `readonly` **hour**: `number`

Hour, 0 to 23.

###### Inherited from

[`ClockTime`](/malagasy-docs/docs/reference/js/date-time/#clocktime).[`hour`](/malagasy-docs/docs/reference/js/date-time/#clocktime)

##### minute

> `readonly` **minute**: `number`

Minute, 0 to 59.

###### Inherited from

[`ClockTime`](/malagasy-docs/docs/reference/js/date-time/#clocktime).[`minute`](/malagasy-docs/docs/reference/js/date-time/#clocktime)

##### month

> `readonly` **month**: `number`

Month, 1 (Janoary) to 12 (Desambra).

###### Inherited from

[`CalendarDate`](/malagasy-docs/docs/reference/js/date-time/#calendardate).[`month`](/malagasy-docs/docs/reference/js/date-time/#calendardate)

##### year

> `readonly` **year**: `number`

Year, 1 to 9999.

###### Inherited from

[`CalendarDate`](/malagasy-docs/docs/reference/js/date-time/#calendardate).[`year`](/malagasy-docs/docs/reference/js/date-time/#calendardate)

***

### ClockTime

A time of day: hour 0–23 and minute 0–59.

#### Example

```ts
const time: ClockTime = { hour: 14, minute: 30 };
```

#### Extended by

- [`CalendarDateTime`](/malagasy-docs/docs/reference/js/date-time/#calendardatetime)

#### Properties

##### hour

> `readonly` **hour**: `number`

Hour, 0 to 23.

##### minute

> `readonly` **minute**: `number`

Minute, 0 to 59.

## Type Aliases

### DateStyle

> **DateStyle** = `"long"` \| `"full"` \| `"medium"` \| `"short"` \| `"numeric"`

Date style for [formatDate](/malagasy-docs/docs/reference/js/date-time/#formatdate); `long` is the default.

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

### NameWidth

> **NameWidth** = `"wide"` \| `"abbreviated"`

Name width: `wide` (`Novambra`, default) or `abbreviated` (`Nov`).

#### Example

```ts
const width: NameWidth = 'abbreviated';
```

***

### SafeParseResult

> **SafeParseResult**\<`T`\> = \{ `data`: `T`; `success`: `true`; \} \| \{ `error`: [`MalagasyIntlError`](/malagasy-docs/docs/reference/js/date-time/#malagasyintlerror); `success`: `false`; \}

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

[`ErrorCode`](/malagasy-docs/docs/reference/js/date-time/#errorcode) \| \{ `code`: [`ErrorCode`](/malagasy-docs/docs/reference/js/date-time/#errorcode); \}

A [MalagasyIntlError](/malagasy-docs/docs/reference/js/date-time/#malagasyintlerror) or its [ErrorCode](/malagasy-docs/docs/reference/js/date-time/#errorcode).

##### locale?

[`MessageLocale`](/malagasy-docs/docs/reference/js/date-time/#messagelocale) = `'en'`

`en` (default) or `fr`.

#### Returns

`string`

A short sentence that fits next to a field.

#### Example

```ts
describeError('INVALID_FORMAT', 'fr'); // "Cette valeur n'est pas écrite dans un format lisible."
```

***

### formatDate()

> **formatDate**(`date`, `style?`): `string`

Writes a date in Malagasy.

#### Parameters

##### date

`string` \| `number` \| [`CalendarDate`](/malagasy-docs/docs/reference/js/date-time/#calendardate) \| `Date`

`YYYY-MM-DD` text, `{ year, month, day }`, or a `Date` (read in its local
  calendar fields).

##### style?

[`DateStyle`](/malagasy-docs/docs/reference/js/date-time/#datestyle) = `DEFAULT_STYLE`

`long` (default), `full`, `medium`, `short` (CLDR) or `numeric` (`dd/MM/y`).

#### Returns

`string`

The formatted date.

#### Throws

[MalagasyIntlError](/malagasy-docs/docs/reference/js/date-time/#malagasyintlerror) `INVALID_FORMAT` for text that is not a real `YYYY-MM-DD` date,
  `OUT_OF_RANGE` for impossible fields or years outside 1–9999, `INVALID_TYPE` for other
  input or an unknown style.

#### Example

```ts
formatDate('2026-11-23'); // '23 Novambra 2026'
formatDate('2026-11-23', 'full'); // 'Alatsinainy 23 Novambra 2026'
formatDate({ year: 1960, month: 6, day: 26 }, 'numeric'); // '26/06/1960'
```

***

### monthName()

> **monthName**(`month`, `width?`): `string`

The Malagasy name of a month.

#### Parameters

##### month

`number`

Month number, 1 (Janoary) to 12 (Desambra).

##### width?

[`NameWidth`](/malagasy-docs/docs/reference/js/date-time/#namewidth) = `'wide'`

`wide` (default) or `abbreviated`.

#### Returns

`string`

The month name.

#### Throws

[MalagasyIntlError](/malagasy-docs/docs/reference/js/date-time/#malagasyintlerror) `OUT_OF_RANGE` outside 1–12, `INVALID_TYPE` for non-integers or an
  unknown width.

#### Example

```ts
monthName(6); // 'Jona'
monthName(11, 'abbreviated'); // 'Nov'
```

***

### parseDate()

> **parseDate**(`text`, `style?`): [`CalendarDate`](/malagasy-docs/docs/reference/js/date-time/#calendardate)

Reads a Malagasy date back into calendar fields: the inverse of [formatDate](/malagasy-docs/docs/reference/js/date-time/#formatdate).

#### Parameters

##### text

`string`

A date in any style [formatDate](/malagasy-docs/docs/reference/js/date-time/#formatdate) writes: `23 Novambra 2026`,
  `Alatsinainy 23 Novambra 2026`, `2026 Nov 23`, `2026-11-23` or `23/11/2026`. Case and
  spacing do not matter; day and month may have one digit.

##### style?

[`DateStyle`](/malagasy-docs/docs/reference/js/date-time/#datestyle)

Optional: read only this style.

#### Returns

[`CalendarDate`](/malagasy-docs/docs/reference/js/date-time/#calendardate)

The calendar date.

#### Throws

[MalagasyIntlError](/malagasy-docs/docs/reference/js/date-time/#malagasyintlerror) `INVALID_TYPE` for non-strings or an unknown style,
  `INVALID_FORMAT` for text in no style, a day that does not exist or a wrong weekday,
  `OUT_OF_RANGE` for a year outside 1–9999. Without a style, the styles are tried in order and
  the first that reads wins (`5 Mey 12` is 5 May of year 12).

#### Example

```ts
parseDate('23 Novambra 2026'); // { year: 2026, month: 11, day: 23 }
parseDate('23/11/2026'); // { year: 2026, month: 11, day: 23 }
```

***

### parseDateTime()

> **parseDateTime**(`text`, `style?`): [`CalendarDateTime`](/malagasy-docs/docs/reference/js/date-time/#calendardatetime)

Reads a date and a time back into fields: the inverse of [spellDateTime](/malagasy-docs/docs/reference/js/date-time/#spelldatetime).

#### Parameters

##### text

`string`

A date in any style, then `amin'ny` and the time in words.

##### style?

[`DateStyle`](/malagasy-docs/docs/reference/js/date-time/#datestyle)

Optional date style to read.

#### Returns

[`CalendarDateTime`](/malagasy-docs/docs/reference/js/date-time/#calendardatetime)

`{ year, month, day, hour, minute }`.

#### Throws

[MalagasyIntlError](/malagasy-docs/docs/reference/js/date-time/#malagasyintlerror) `INVALID_TYPE` for non-strings, `INVALID_FORMAT` for text that
  is not a date and a time, `OUT_OF_RANGE` for a year outside 1 to 9999.

#### Example

```ts
parseDateTime("23 Novambra 2026 amin'ny roa ora sy telopolo minitra tolakandro");
// { year: 2026, month: 11, day: 23, hour: 14, minute: 30 }
```

***

### parseTime()

> **parseTime**(`text`): [`ClockTime`](/malagasy-docs/docs/reference/js/date-time/#clocktime)

Reads a time said in Malagasy back into hour and minute: the inverse of [spellTime](/malagasy-docs/docs/reference/js/date-time/#spelltime).

#### Parameters

##### text

`string`

A time as [spellTime](/malagasy-docs/docs/reference/js/date-time/#spelltime) says it, in any case and spacing, with or without
  `amin'ny`.

#### Returns

[`ClockTime`](/malagasy-docs/docs/reference/js/date-time/#clocktime)

The time.

#### Throws

[MalagasyIntlError](/malagasy-docs/docs/reference/js/date-time/#malagasyintlerror) `INVALID_TYPE` for non-strings, `INVALID_FORMAT` for anything else.

#### Example

```ts
parseTime("amin'ny roa ora sy telopolo minitra tolakandro"); // { hour: 14, minute: 30 }
```

***

### safeFormatDate()

> **safeFormatDate**(...`args`): [`SafeParseResult`](/malagasy-docs/docs/reference/js/date-time/#safeparseresult)\<`string`\>

Like [formatDate](/malagasy-docs/docs/reference/js/date-time/#formatdate), but returns the error instead of throwing it.

#### Parameters

##### args

...\[`date`: `string` \| `number` \| [`CalendarDate`](/malagasy-docs/docs/reference/js/date-time/#calendardate) \| `Date`, `style`: [`DateStyle`](/malagasy-docs/docs/reference/js/date-time/#datestyle)\]

The arguments of [formatDate](/malagasy-docs/docs/reference/js/date-time/#formatdate).

#### Returns

[`SafeParseResult`](/malagasy-docs/docs/reference/js/date-time/#safeparseresult)\<`string`\>

`{ success: true, data }` or `{ success: false, error }`.

#### Example

```ts
safeFormatDate('2026-11-23'); // { success: true, data: '23 Novambra 2026' }
safeFormatDate('2026-02-30').success; // false
```

***

### safeMonthName()

> **safeMonthName**(...`args`): [`SafeParseResult`](/malagasy-docs/docs/reference/js/date-time/#safeparseresult)\<`string`\>

Like [monthName](/malagasy-docs/docs/reference/js/date-time/#monthname), but returns the error instead of throwing it.

#### Parameters

##### args

...\[`month`: `number`, `width`: [`NameWidth`](/malagasy-docs/docs/reference/js/date-time/#namewidth)\]

The arguments of [monthName](/malagasy-docs/docs/reference/js/date-time/#monthname).

#### Returns

[`SafeParseResult`](/malagasy-docs/docs/reference/js/date-time/#safeparseresult)\<`string`\>

`{ success: true, data }` or `{ success: false, error }`.

#### Example

```ts
safeMonthName(11); // { success: true, data: 'Novambra' }
safeMonthName(13).success; // false
```

***

### safeParseDate()

> **safeParseDate**(`text`, `style?`): [`SafeParseResult`](/malagasy-docs/docs/reference/js/date-time/#safeparseresult)\<[`CalendarDate`](/malagasy-docs/docs/reference/js/date-time/#calendardate)\>

Reads a Malagasy date without throwing.

#### Parameters

##### text

`unknown`

A date as [formatDate](/malagasy-docs/docs/reference/js/date-time/#formatdate) writes it, in any style, any case and spacing.

##### style?

[`DateStyle`](/malagasy-docs/docs/reference/js/date-time/#datestyle)

Optional: read only this style.

#### Returns

[`SafeParseResult`](/malagasy-docs/docs/reference/js/date-time/#safeparseresult)\<[`CalendarDate`](/malagasy-docs/docs/reference/js/date-time/#calendardate)\>

`{ success: true, data }` with the calendar date, or `{ success: false, error }`.

#### Example

```ts
const result = safeParseDate('23 Novambra 2026');
if (result.success) result.data; // { year: 2026, month: 11, day: 23 }
```

***

### safeParseDateTime()

> **safeParseDateTime**(`text`, `style?`): [`SafeParseResult`](/malagasy-docs/docs/reference/js/date-time/#safeparseresult)\<[`CalendarDateTime`](/malagasy-docs/docs/reference/js/date-time/#calendardatetime)\>

Reads a date and a time, as [spellDateTime](/malagasy-docs/docs/reference/js/date-time/#spelldatetime) writes them, without throwing.

#### Parameters

##### text

`unknown`

A date in any style, then `amin'ny` and the time in words.

##### style?

[`DateStyle`](/malagasy-docs/docs/reference/js/date-time/#datestyle)

Optional date style to read; every style is tried when omitted.

#### Returns

[`SafeParseResult`](/malagasy-docs/docs/reference/js/date-time/#safeparseresult)\<[`CalendarDateTime`](/malagasy-docs/docs/reference/js/date-time/#calendardatetime)\>

`{ success: true, data }` with the fields, or `{ success: false, error }`.

#### Example

```ts
const result = safeParseDateTime("23 Novambra 2026 amin'ny roa ora tolakandro");
if (result.success) result.data.hour; // 14
```

***

### safeParseTime()

> **safeParseTime**(`text`): [`SafeParseResult`](/malagasy-docs/docs/reference/js/date-time/#safeparseresult)\<[`ClockTime`](/malagasy-docs/docs/reference/js/date-time/#clocktime)\>

Reads a time said in Malagasy without throwing.

#### Parameters

##### text

`unknown`

A time as [spellTime](/malagasy-docs/docs/reference/js/date-time/#spelltime) says it.

#### Returns

[`SafeParseResult`](/malagasy-docs/docs/reference/js/date-time/#safeparseresult)\<[`ClockTime`](/malagasy-docs/docs/reference/js/date-time/#clocktime)\>

`{ success: true, data }` with the time, or `{ success: false, error }`.

#### Example

```ts
const result = safeParseTime("amin'ny roa ora sy telopolo minitra tolakandro");
if (result.success) result.data; // { hour: 14, minute: 30 }
```

***

### safeSpellDateTime()

> **safeSpellDateTime**(...`args`): [`SafeParseResult`](/malagasy-docs/docs/reference/js/date-time/#safeparseresult)\<`string`\>

Like [spellDateTime](/malagasy-docs/docs/reference/js/date-time/#spelldatetime), but returns the error instead of throwing it.

#### Parameters

##### args

...\[`dateTime`: `string` \| `number` \| `Date` \| [`CalendarDateTime`](/malagasy-docs/docs/reference/js/date-time/#calendardatetime), `style?`: [`DateStyle`](/malagasy-docs/docs/reference/js/date-time/#datestyle)\]

The arguments of [spellDateTime](/malagasy-docs/docs/reference/js/date-time/#spelldatetime).

#### Returns

[`SafeParseResult`](/malagasy-docs/docs/reference/js/date-time/#safeparseresult)\<`string`\>

`{ success: true, data }` or `{ success: false, error }`.

#### Example

```ts
safeSpellDateTime('2026-11-23T14:30'); // { success: true, data: "23 Novambra 2026 amin'ny roa ora sy telopolo minitra tolakandro" }
safeSpellDateTime('2026-11-23').success; // false
```

***

### safeSpellTime()

> **safeSpellTime**(...`args`): [`SafeParseResult`](/malagasy-docs/docs/reference/js/date-time/#safeparseresult)\<`string`\>

Like [spellTime](/malagasy-docs/docs/reference/js/date-time/#spelltime), but returns the error instead of throwing it.

#### Parameters

##### args

...\[`time`: `string` \| `number` \| [`ClockTime`](/malagasy-docs/docs/reference/js/date-time/#clocktime) \| `Date`\]

The arguments of [spellTime](/malagasy-docs/docs/reference/js/date-time/#spelltime).

#### Returns

[`SafeParseResult`](/malagasy-docs/docs/reference/js/date-time/#safeparseresult)\<`string`\>

`{ success: true, data }` or `{ success: false, error }`.

#### Example

```ts
safeSpellTime('14:30'); // { success: true, data: "amin'ny roa ora sy telopolo minitra tolakandro" }
safeSpellTime('25:00').success; // false
```

***

### safeWeekdayName()

> **safeWeekdayName**(...`args`): [`SafeParseResult`](/malagasy-docs/docs/reference/js/date-time/#safeparseresult)\<`string`\>

Like [weekdayName](/malagasy-docs/docs/reference/js/date-time/#weekdayname), but returns the error instead of throwing it.

#### Parameters

##### args

...\[`isoWeekday`: `number`, `width`: [`NameWidth`](/malagasy-docs/docs/reference/js/date-time/#namewidth)\]

The arguments of [weekdayName](/malagasy-docs/docs/reference/js/date-time/#weekdayname).

#### Returns

[`SafeParseResult`](/malagasy-docs/docs/reference/js/date-time/#safeparseresult)\<`string`\>

`{ success: true, data }` or `{ success: false, error }`.

#### Example

```ts
safeWeekdayName(1); // { success: true, data: 'Alatsinainy' }
safeWeekdayName(8).success; // false
```

***

### spellDateTime()

> **spellDateTime**(`dateTime`, `style?`): `string`

Writes a date and a time in Malagasy: the date in a style, then the time in words.

#### Parameters

##### dateTime

`string` \| `number` \| `Date` \| [`CalendarDateTime`](/malagasy-docs/docs/reference/js/date-time/#calendardatetime)

`YYYY-MM-DDTHH:MM` text (a space may replace the `T`),
  `{ year, month, day, hour, minute }`, or a `Date` (read in its local time).

##### style?

[`DateStyle`](/malagasy-docs/docs/reference/js/date-time/#datestyle)

The date style: `long` (default), `full`, `medium`, `short` or `numeric`.

#### Returns

`string`

The date, then the time in words.

#### Throws

[MalagasyIntlError](/malagasy-docs/docs/reference/js/date-time/#malagasyintlerror) `INVALID_FORMAT` for text that is not a date and a time or a day
  that does not exist, `OUT_OF_RANGE` for fields out of range, `INVALID_TYPE` for other
  input or an unknown style.

#### Example

```ts
spellDateTime('2026-11-23T14:30'); // "23 Novambra 2026 amin'ny roa ora sy telopolo minitra tolakandro"
spellDateTime('2026-11-23T14:30', 'full'); // "Alatsinainy 23 Novambra 2026 amin'ny roa ora sy telopolo minitra tolakandro"
```

***

### spellTime()

> **spellTime**(`time`): `string`

Says a time of day in Malagasy: `amin'ny`, the hour on a 12-hour clock and `ora` (hour), the minutes, then
the part of the day.

#### Parameters

##### time

`string` \| `number` \| [`ClockTime`](/malagasy-docs/docs/reference/js/date-time/#clocktime) \| `Date`

`HH:MM` text, `{ hour, minute }`, or a `Date` (read in its local time).

#### Returns

`string`

The time in words.

#### Throws

[MalagasyIntlError](/malagasy-docs/docs/reference/js/date-time/#malagasyintlerror) `INVALID_FORMAT` for text that is not `HH:MM`, `OUT_OF_RANGE` for an
  hour outside 0–23 or a minute outside 0–59, `INVALID_TYPE` for other input.

#### Example

```ts
spellTime('14:30'); // "amin'ny roa ora sy telopolo minitra tolakandro"
spellTime('07:15'); // "amin'ny fito ora sy dimy ambin'ny folo minitra maraina"
spellTime('17:45'); // "amin'ny dimy ora sy dimy amby efapolo minitra tolakandro"
```

***

### tryFormatDate()

> **tryFormatDate**(...`args`): `string` \| `undefined`

Like [formatDate](/malagasy-docs/docs/reference/js/date-time/#formatdate), but returns `undefined` instead of throwing.

#### Parameters

##### args

...\[`date`: `string` \| `number` \| [`CalendarDate`](/malagasy-docs/docs/reference/js/date-time/#calendardate) \| `Date`, `style`: [`DateStyle`](/malagasy-docs/docs/reference/js/date-time/#datestyle)\]

The arguments of [formatDate](/malagasy-docs/docs/reference/js/date-time/#formatdate).

#### Returns

`string` \| `undefined`

The value, or `undefined`.

#### Example

```ts
tryFormatDate('2026-11-23'); // '23 Novambra 2026'
tryFormatDate('2026-02-30'); // undefined
```

***

### tryMonthName()

> **tryMonthName**(...`args`): `string` \| `undefined`

Like [monthName](/malagasy-docs/docs/reference/js/date-time/#monthname), but returns `undefined` instead of throwing.

#### Parameters

##### args

...\[`month`: `number`, `width`: [`NameWidth`](/malagasy-docs/docs/reference/js/date-time/#namewidth)\]

The arguments of [monthName](/malagasy-docs/docs/reference/js/date-time/#monthname).

#### Returns

`string` \| `undefined`

The value, or `undefined`.

#### Example

```ts
tryMonthName(11); // 'Novambra'
tryMonthName(13); // undefined
```

***

### tryParseDate()

> **tryParseDate**(`text`, `style?`): [`CalendarDate`](/malagasy-docs/docs/reference/js/date-time/#calendardate) \| `undefined`

Reads a Malagasy date, or gives `undefined` instead of throwing.

#### Parameters

##### text

`unknown`

A date in any style [formatDate](/malagasy-docs/docs/reference/js/date-time/#formatdate) writes.

##### style?

[`DateStyle`](/malagasy-docs/docs/reference/js/date-time/#datestyle)

Optional: read only this style.

#### Returns

[`CalendarDate`](/malagasy-docs/docs/reference/js/date-time/#calendardate) \| `undefined`

The calendar date, or `undefined` when [parseDate](/malagasy-docs/docs/reference/js/date-time/#parsedate) would throw.

#### Example

```ts
tryParseDate('23/11/2026'); // { year: 2026, month: 11, day: 23 }
tryParseDate('30/02/2026'); // undefined
```

***

### tryParseDateTime()

> **tryParseDateTime**(`text`, `style?`): [`CalendarDateTime`](/malagasy-docs/docs/reference/js/date-time/#calendardatetime) \| `undefined`

Reads a date and a time, or gives `undefined` instead of throwing.

#### Parameters

##### text

`unknown`

A date and a time as [spellDateTime](/malagasy-docs/docs/reference/js/date-time/#spelldatetime) writes them.

##### style?

[`DateStyle`](/malagasy-docs/docs/reference/js/date-time/#datestyle)

Optional date style to read.

#### Returns

[`CalendarDateTime`](/malagasy-docs/docs/reference/js/date-time/#calendardatetime) \| `undefined`

The fields, or `undefined` when [parseDateTime](/malagasy-docs/docs/reference/js/date-time/#parsedatetime) would throw.

#### Example

```ts
tryParseDateTime("23 Novambra 2026 amin'ny roa ora tolakandro")?.hour; // 14
tryParseDateTime('23 Novambra 2026'); // undefined
```

***

### tryParseTime()

> **tryParseTime**(`text`): [`ClockTime`](/malagasy-docs/docs/reference/js/date-time/#clocktime) \| `undefined`

Reads a time said in Malagasy, or gives `undefined` instead of throwing.

#### Parameters

##### text

`unknown`

A time as [spellTime](/malagasy-docs/docs/reference/js/date-time/#spelltime) says it.

#### Returns

[`ClockTime`](/malagasy-docs/docs/reference/js/date-time/#clocktime) \| `undefined`

The time, or `undefined` when [parseTime](/malagasy-docs/docs/reference/js/date-time/#parsetime) would throw.

#### Example

```ts
tryParseTime("amin'ny fito ora maraina"); // { hour: 7, minute: 0 }
tryParseTime('seven'); // undefined
```

***

### trySpellDateTime()

> **trySpellDateTime**(...`args`): `string` \| `undefined`

Like [spellDateTime](/malagasy-docs/docs/reference/js/date-time/#spelldatetime), but returns `undefined` instead of throwing.

#### Parameters

##### args

...\[`dateTime`: `string` \| `number` \| `Date` \| [`CalendarDateTime`](/malagasy-docs/docs/reference/js/date-time/#calendardatetime), `style?`: [`DateStyle`](/malagasy-docs/docs/reference/js/date-time/#datestyle)\]

The arguments of [spellDateTime](/malagasy-docs/docs/reference/js/date-time/#spelldatetime).

#### Returns

`string` \| `undefined`

The value, or `undefined`.

#### Example

```ts
trySpellDateTime('2026-11-23T14:30'); // "23 Novambra 2026 amin'ny roa ora sy telopolo minitra tolakandro"
trySpellDateTime('2026-11-23'); // undefined
```

***

### trySpellTime()

> **trySpellTime**(...`args`): `string` \| `undefined`

Like [spellTime](/malagasy-docs/docs/reference/js/date-time/#spelltime), but returns `undefined` instead of throwing.

#### Parameters

##### args

...\[`time`: `string` \| `number` \| [`ClockTime`](/malagasy-docs/docs/reference/js/date-time/#clocktime) \| `Date`\]

The arguments of [spellTime](/malagasy-docs/docs/reference/js/date-time/#spelltime).

#### Returns

`string` \| `undefined`

The value, or `undefined`.

#### Example

```ts
trySpellTime('14:30'); // "amin'ny roa ora sy telopolo minitra tolakandro"
trySpellTime('25:00'); // undefined
```

***

### tryWeekdayName()

> **tryWeekdayName**(...`args`): `string` \| `undefined`

Like [weekdayName](/malagasy-docs/docs/reference/js/date-time/#weekdayname), but returns `undefined` instead of throwing.

#### Parameters

##### args

...\[`isoWeekday`: `number`, `width`: [`NameWidth`](/malagasy-docs/docs/reference/js/date-time/#namewidth)\]

The arguments of [weekdayName](/malagasy-docs/docs/reference/js/date-time/#weekdayname).

#### Returns

`string` \| `undefined`

The value, or `undefined`.

#### Example

```ts
tryWeekdayName(1); // 'Alatsinainy'
tryWeekdayName(8); // undefined
```

***

### weekdayName()

> **weekdayName**(`isoWeekday`, `width?`): `string`

The Malagasy name of a weekday, numbered as in ISO 8601 (Monday 1 … Sunday 7).

#### Parameters

##### isoWeekday

`number`

1 (Alatsinainy) to 7 (Alahady).

##### width?

[`NameWidth`](/malagasy-docs/docs/reference/js/date-time/#namewidth) = `'wide'`

`wide` (default) or `abbreviated`.

#### Returns

`string`

The weekday name.

#### Throws

[MalagasyIntlError](/malagasy-docs/docs/reference/js/date-time/#malagasyintlerror) `OUT_OF_RANGE` outside 1–7, `INVALID_TYPE` for non-integers or an
  unknown width.

#### Example

```ts
weekdayName(1); // 'Alatsinainy'
weekdayName(7, 'abbreviated'); // 'Alah'
```
