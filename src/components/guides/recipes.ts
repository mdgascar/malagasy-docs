/**
 * The form recipes of the Frameworks page: a phone field grouped while the user types, checked
 * on every change, with a message in French for the end user. One recipe per framework.
 */
import type { Sample } from '../landing/samples.ts';

const FORM_IMPORTS = `import { describeError, formatPhoneInput, safeParsePhone } from '@mdgascar/malagasy-intl';`;

export const recipes: Sample[] = [
  {
    id: 'react-form',
    file: 'PhoneField.tsx',
    lang: 'tsx',
    source: `import { useState } from 'react';
${FORM_IMPORTS}

export function PhoneField() {
  const [text, setText] = useState('');
  const result = text === '' ? undefined : safeParsePhone(text);

  return (
    <label>
      Phone
      <input
        value={text}
        inputMode="tel"
        onChange={(event) => setText(formatPhoneInput(event.target.value))}
      />
      {result?.success === false && <p role="alert">{describeError(result.error, 'fr')}</p>}
    </label>
  );
}`,
  },
  {
    id: 'vue-form',
    file: 'PhoneField.vue',
    lang: 'vue',
    source: `<script setup lang="ts">
import { computed, ref } from 'vue';
${FORM_IMPORTS}

const text = ref('');
const message = computed(() => {
  if (text.value === '') return undefined;
  const result = safeParsePhone(text.value);
  return result.success ? undefined : describeError(result.error, 'fr');
});
</script>

<template>
  <label>
    Phone
    <input
      :value="text"
      inputmode="tel"
      @input="text = formatPhoneInput(($event.target as HTMLInputElement).value)"
    />
  </label>
  <p v-if="message" role="alert">{{ message }}</p>
</template>`,
  },
  {
    id: 'angular-form',
    file: 'phone-field.component.ts',
    lang: 'ts',
    source: `import { Component, computed, signal } from '@angular/core';
${FORM_IMPORTS}

@Component({
  selector: 'app-phone-field',
  template: \`
    <label>
      Phone
      <input [value]="text()" inputmode="tel" (input)="type($event)" />
    </label>
    @if (message()) {
      <p role="alert">{{ message() }}</p>
    }
  \`,
})
export class PhoneFieldComponent {
  text = signal('');
  message = computed(() => {
    if (this.text() === '') return undefined;
    const result = safeParsePhone(this.text());
    return result.success ? undefined : describeError(result.error, 'fr');
  });

  type(event: Event): void {
    this.text.set(formatPhoneInput((event.target as HTMLInputElement).value));
  }
}`,
  },
  {
    id: 'svelte-form',
    file: 'PhoneField.svelte',
    lang: 'svelte',
    source: `<script lang="ts">
${FORM_IMPORTS}
  let text = $state('');
  const result = $derived(text === '' ? undefined : safeParsePhone(text));
</script>

<label>
  Phone
  <input
    value={text}
    inputmode="tel"
    oninput={(event) => (text = formatPhoneInput(event.currentTarget.value))}
  />
</label>
{#if result?.success === false}
  <p role="alert">{describeError(result.error, 'fr')}</p>
{/if}`,
  },
  {
    id: 'node-form',
    file: 'server.ts',
    lang: 'ts',
    source: `import { describeError, formatPhone, safeParsePhone } from '@mdgascar/malagasy-intl';

export default {
  async fetch(request: Request): Promise<Response> {
    const { phone } = await request.json();
    const result = safeParsePhone(phone);
    if (!result.success) {
      return Response.json(
        { code: result.error.code, message: describeError(result.error, 'fr') },
        { status: 422 },
      );
    }
    return Response.json({ phone: formatPhone(result.data, 'e164') });
  },
};`,
  },
  {
    id: 'schema',
    file: 'schema.ts',
    lang: 'ts',
    source: `import { z } from 'zod';
import * as v from 'valibot';
import { describeError, isValidPhone, safeParsePhone } from '@mdgascar/malagasy-intl';

export const ZodPhone = z.string().transform((value, context) => {
  const result = safeParsePhone(value);
  if (result.success) return result.data;
  context.addIssue({ code: 'custom', message: describeError(result.error, 'fr') });
  return z.NEVER;
});

export const ValibotPhone = v.pipe(
  v.string(),
  v.check(isValidPhone, describeError('INVALID_FORMAT', 'fr')),
);`,
  },
  {
    id: 'php-form',
    file: 'order.php',
    lang: 'php',
    source: `use Mdgascar\\MalagasyIntl\\MessageLocale;
use Mdgascar\\MalagasyIntl\\PhoneNumber\\PhoneNumber;

$phone = $_POST['phone'] ?? '';
$value = $phone === '' ? '' : PhoneNumber::formatInput($phone);
$result = PhoneNumber::safeParse($phone);

if (!$result->success) {
    echo $result->error?->errorCode->describe(MessageLocale::French);
}`,
  },
  {
    id: 'laravel-form',
    file: 'StoreOrderRequest.php',
    lang: 'php',
    source: `use Illuminate\\Foundation\\Http\\FormRequest;

final class StoreOrderRequest extends FormRequest
{
    public function rules(): array
    {
        return [
            'phone' => ['required', 'mg_phone:mobile'],
            'total' => ['required', 'mg_ariary'],
            'paid_on' => ['required', 'mg_date'],
        ];
    }
}`,
  },
  {
    id: 'laravel-view',
    file: 'create.blade.php',
    lang: 'blade',
    source: `<input name="phone" inputmode="tel" value="@mgPhoneInput(old('phone'))">
<input name="total" inputmode="decimal" value="@mgAmountInput(old('total'))">
@error('phone') <p role="alert">{{ $message }}</p> @enderror
@error('paid_on') <p role="alert">{{ $message }}</p> @enderror`,
  },
  {
    id: 'symfony-form',
    file: 'OrderInput.php',
    lang: 'php',
    source: `use Mdgascar\\MalagasyIntl\\PhoneNumber\\PhoneLineType;
use Mdgascar\\MalagasyIntl\\ReadableText;
use Mdgascar\\MalagasyIntlBundle\\Validator\\AriaryAmount;
use Mdgascar\\MalagasyIntlBundle\\Validator\\MalagasyPhone;
use Mdgascar\\MalagasyIntlBundle\\Validator\\MalagasyText;
use Symfony\\Component\\Validator\\Constraints as Assert;

final class OrderInput
{
    #[Assert\\NotBlank, MalagasyPhone(type: PhoneLineType::Mobile)]
    public ?string $phone = null;

    #[Assert\\NotBlank, AriaryAmount]
    public ?string $total = null;

    #[Assert\\NotBlank, MalagasyText(ReadableText::Date)]
    public ?string $paidOn = null;
}`,
  },
  {
    id: 'symfony-view',
    file: 'new.html.twig',
    lang: 'twig',
    source: `<input name="phone" inputmode="tel" value="{{ input.phone|mg_phone_input }}">
<input name="total" inputmode="decimal" value="{{ input.total|mg_amount_input }}">
{% for violation in violations %}
  <p role="alert">{{ violation.message }}</p>
{% endfor %}`,
  },
  {
    id: 'laravel-settings',
    file: 'OrderController.php',
    lang: 'php',
    source: `use Mdgascar\\MalagasyIntl\\Malagasy;

final class OrderController
{
    public function __construct(private readonly Malagasy $mg) {}

    public function show(Order $order): array
    {
        return [
            'total' => $this->mg->money($order->total),
            'phone' => $this->mg->phone($order->phone),
            'paid_on' => $this->mg->date($order->paid_on),
        ];
    }
}`,
  },
  {
    id: 'symfony-settings',
    file: 'OrderController.php',
    lang: 'php',
    source: `use Mdgascar\\MalagasyIntl\\Malagasy;
use Symfony\\Component\\HttpFoundation\\JsonResponse;
use Symfony\\Component\\Routing\\Attribute\\Route;

final class OrderController
{
    public function __construct(private readonly Malagasy $mg) {}

    #[Route('/orders/{id}')]
    public function show(Order $order): JsonResponse
    {
        return new JsonResponse([
            'total' => $this->mg->money($order->total),
            'phone' => $this->mg->phone($order->phone),
            'paid_on' => $this->mg->date($order->paidOn),
        ]);
    }
}`,
  },
];
