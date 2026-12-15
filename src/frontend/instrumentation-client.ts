// Copyright The OpenTelemetry Authors
// SPDX-License-Identifier: Apache-2.0

import { getWebInstrumentations, initializeFaro } from '@grafana/faro-web-sdk';
import { TracingInstrumentation } from '@grafana/faro-web-tracing';

// The collector URL is set at runtime through the PUBLIC_FARO_COLLECTOR_URL
// environment variable. pages/_document.tsx writes it into window.ENV, so one
// image can point at a different collector in each deployment.
const faroUrl = window.ENV?.NEXT_PUBLIC_FARO_URL;

if (faroUrl) {
  initializeFaro({
    url: faroUrl,
    app: { name: 'shop', version: '3.2.0', environment: 'default' },
    sessionTracking: { samplingRate: 1 },
    trackResources: true,
    instrumentations: [
      ...getWebInstrumentations({ captureConsole: true, enablePerformanceInstrumentation: true }),
      new TracingInstrumentation(), // traceparent on same-origin calls (Faro's default)
    ],
  });
}
