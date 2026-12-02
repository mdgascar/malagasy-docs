/**
 * The same receipt in every framework: the source shown on the landing editor and on the docs
 * Frameworks page. Every value is computed from the constants below, never typed twice.
 */
export const AMOUNT = 150000;
export const PHONE = '0341234567';
export const DATE = '2026-11-23';

const JS_IMPORTS = `import { formatAriary, spellAriary } from '@mdgascar/ariary';
import { formatPhone } from '@mdgascar/phone-number';
import { formatDate } from '@mdgascar/date-time';`;

export interface Sample {
  id: string;
  file: string;
  /** Highlighting language for the docs Frameworks page. */
  lang: string;
  source: string;
}

const samples: Sample[] = [
  {
    id: 'ts',
    file: 'receipt.ts',
    lang: 'ts',
    source: `${JS_IMPORTS}

const receipt = {
  amount: formatAriary(${AMOUNT}),
  words: spellAriary(${AMOUNT}),
  phone: formatPhone('${PHONE}', 'international'),
  date: formatDate('${DATE}', 'full'),
} satisfies Record<string, string>;`,
  },
  {
    id: 'react',
    file: 'Receipt.tsx',
    lang: 'tsx',
    source: `${JS_IMPORTS}

export function Receipt({ order }: { order: Order }) {
  return (
    <dl>
      <dd>{formatAriary(order.total)}</dd>
      <dd>{spellAriary(order.total)}</dd>
      <dd>{formatPhone(order.phone, 'international')}</dd>
      <dd>{formatDate(order.paidOn, 'full')}</dd>
    </dl>
  );
}`,
  },
  {
    id: 'vue',
    file: 'Receipt.vue',
    lang: 'vue',
    source: `<script setup lang="ts">
${JS_IMPORTS}
defineProps<{ order: Order }>();
</script>

<template>
  <p>{{ formatAriary(order.total) }}</p>
  <p>{{ spellAriary(order.total) }}</p>
  <p>{{ formatPhone(order.phone, 'international') }}</p>
  <p>{{ formatDate(order.paidOn, 'full') }}</p>
</template>`,
  },
  {
    id: 'angular',
    file: 'receipt.component.ts',
    lang: 'ts',
    source: `import { Component, computed, input } from '@angular/core';
${JS_IMPORTS}

@Component({ selector: 'app-receipt', template: '{{ amount() }} · {{ words() }}' })
export class ReceiptComponent {
  order = input.required<Order>();
  amount = computed(() => formatAriary(this.order().total));
  words = computed(() => spellAriary(this.order().total));
  phone = computed(() => formatPhone(this.order().phone, 'international'));
  date = computed(() => formatDate(this.order().paidOn, 'full'));
}`,
  },
  {
    id: 'svelte',
    file: 'Receipt.svelte',
    lang: 'svelte',
    source: `<script lang="ts">
${JS_IMPORTS}
  let { order }: { order: Order } = $props();
</script>

<p>{formatAriary(order.total)}</p>
<p>{spellAriary(order.total)}</p>
<p>{formatPhone(order.phone, 'international')}</p>
<p>{formatDate(order.paidOn, 'full')}</p>`,
  },
  {
    id: 'node',
    file: 'server.ts',
    lang: 'ts',
    source: `${JS_IMPORTS}

export default {
  fetch: () =>
    Response.json({
      amount: formatAriary(${AMOUNT}),
      words: spellAriary(${AMOUNT}),
      phone: formatPhone('${PHONE}', 'international'),
      date: formatDate('${DATE}', 'full'),
    }),
};`,
  },
  {
    id: 'php',
    file: 'receipt.php',
    lang: 'php',
    source: `use Mdgascar\\MalagasyIntl\\Ariary\\Ariary;
use Mdgascar\\MalagasyIntl\\PhoneNumber\\{PhoneNumber, PhoneNumberFormat};
use Mdgascar\\MalagasyIntl\\DateTime\\{DateStyle, MalagasyDate};

$receipt = [
    'amount' => Ariary::fromInt(${AMOUNT})->format(),
    'words' => Ariary::fromInt(${AMOUNT})->spell(),
    'phone' => PhoneNumber::parse('${PHONE}')->format(PhoneNumberFormat::International),
    'date' => MalagasyDate::fromString('${DATE}')->format(DateStyle::Full),
];`,
  },
  {
    id: 'laravel',
    file: 'receipt.blade.php',
    lang: 'blade',
    source: `{{-- Order casts: 'total' => AsAriary::class, 'phone' => AsPhoneNumber::class --}}
@use('Mdgascar\\MalagasyIntl\\PhoneNumber\\PhoneNumberFormat')
@use('Mdgascar\\MalagasyIntl\\DateTime\\DateStyle')

<p>@ariary($order->total)</p>
<p>{{ $order->total->spell() }}</p>
<p>@mgPhone($order->phone, PhoneNumberFormat::International)</p>
<p>@mgDate($order->paid_on, DateStyle::Full)</p>`,
  },
  {
    id: 'symfony',
    file: 'receipt.html.twig',
    lang: 'twig',
    source: `{# Doctrine types: order.total is an Ariary, order.phone a PhoneNumber #}

<p>{{ order.total|ariary }}</p>
<p>{{ order.total.spell }}</p>
<p>{{ order.phone|mg_phone('international') }}</p>
<p>{{ order.paidOn|mg_date('full') }}</p>`,
  },
];

const LANDING_SAMPLE_IDS: readonly string[] = ['ts', 'php'];

/** The landing demo keeps one sample per language; the docs Frameworks page shows them all. */
export const landingSamples: Sample[] = samples.filter((item) =>
  LANDING_SAMPLE_IDS.includes(item.id),
);

/** A sample by id, for the docs Frameworks page. */
export function sampleById(id: string): Sample {
  const found = samples.find((item) => item.id === id);
  if (found === undefined) throw new Error(`No framework sample "${id}"`);
  return found;
}
