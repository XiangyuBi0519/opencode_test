```
iex "& {$(irm https://bun.com/install.ps1)} -Version 1.3.14"
```

----
```
$env:OPENCODE_KV_TRACE_DIR = Join-Path (Get-Location).Path "kv-study-output\run-001"
$env:OPENCODE_KV_RUN_ID = "run-001"
$env:OPENCODE_EXPERIMENTAL = "false"
$env:OPENCODE_EXPERIMENTAL_NATIVE_LLM = "false"

bun run dev
```
```
PS C:\Users\b30080604\Desktop\opencode_test-codex-kv-retention-analysis> bun --version
1.3.14
PS C:\Users\b30080604\Desktop\opencode_test-codex-kv-retention-analysis> bun install --frozen-lockfile
bun install v1.3.14 (0d9b296a)
warn: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @lydell/node-pty-darwin-arm64

warn: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @lydell/node-pty-darwin-x64

warn: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @lydell/node-pty-linux-arm64

warn: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @lydell/node-pty-win32-arm64

warn: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @lydell/node-pty-linux-x64

warn: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @lydell/node-pty-win32-x64

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest effect

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest solid-list

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @smithy/util-utf8

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @solid-primitives/resize-observer

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @effect/platform-node

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @tanstack/solid-virtual

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest tailwindcss

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @solid-primitives/i18n

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @solid-primitives/timer

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest shiki

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @stripe/stripe-js

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @pierre/trees

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @openauthjs/openauth

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @types/luxon

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @solid-primitives/media

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest typescript

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest tw-animate-css

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @parcel/watcher

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @playwright/test

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @dnd-kit/helpers

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @thisbeyond/solid-dnd

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @tailwindcss/vite

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest marked-shiki

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @solid-primitives/event-bus

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @opentui/solid

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest vite

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @types/bun

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @sentry/solid

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @solid-primitives/scheduled

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @typescript/native-preview

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @dnd-kit/solid

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest wrangler

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @happy-dom/global-registrator

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @solid-primitives/websocket

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @dnd-kit/dom

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest vite-plugin-solid

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @types/node

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest marked

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @dnd-kit/abstract

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @solidjs/meta

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @shikijs/transformers

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest fuzzysort

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @tsconfig/bun

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @solid-primitives/audio

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @smithy/eventstream-codec

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest vite-plugin-icons-spritesheet

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @tanstack/solid-query

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @kobalte/core

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @sentry/vite-plugin

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest diff

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @solid-primitives/active-element

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @jsx-email/render

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @cloudflare/vite-plugin

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @ibm/plex

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest solid-js

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest remeda

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest luxon

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @solid-primitives/storage

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @solid-primitives/event-listener

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @upstash/redis

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @webgpu/types

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @solidjs/router

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @solid-primitives/scroll

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @opentui/core

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest chart.js

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest nitro

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest drizzle-kit

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @cloudflare/workers-types

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @tsconfig/node22

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest solid-stripe

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @planetscale/database

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest zod

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest mysql2

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest aws4fetch

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @aws-sdk/client-sts

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest stripe

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest postgres

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest ulid

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @ai-sdk/openai

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @ai-sdk/anthropic

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest openai

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest drizzle-orm

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @ai-sdk/openai-compatible

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest ai

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @jsx-email/all

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @jsx-email/cli

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @types/react

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest cloudflare

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @parcel/watcher-darwin-arm64

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest react

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @parcel/watcher-darwin-x64

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @parcel/watcher-linux-arm64-glibc

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @parcel/watcher-linux-arm64-musl

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @parcel/watcher-linux-x64-glibc

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @parcel/watcher-linux-x64-musl

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @parcel/watcher-win32-x64

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @types/cross-spawn

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @parcel/watcher-win32-arm64

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @types/npm-package-arg

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @types/semver

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @types/npmcli__arborist

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @types/turndown

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @ai-sdk/amazon-bedrock

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @ai-sdk/cerebras

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @types/which

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @ai-sdk/azure

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @ai-sdk/gateway

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @ai-sdk/cohere

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @ai-sdk/deepinfra

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @ai-sdk/google

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @ai-sdk/alibaba

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @ai-sdk/google-vertex

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @ai-sdk/groq

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @ai-sdk/perplexity

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @ai-sdk/provider-utils

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @ai-sdk/mistral

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @ai-sdk/provider

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @ai-sdk/vercel

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @ai-sdk/xai

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @ai-sdk/togetherai

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @aws-sdk/credential-providers

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @effect/opentelemetry

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @ff-labs/fff-bun

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @effect/sql-sqlite-bun

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @npmcli/config

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @openrouter/ai-sdk-provider

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @opentelemetry/api

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @opentelemetry/context-async-hooks

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @opentelemetry/exporter-trace-otlp-http

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @opentelemetry/sdk-trace-base

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest ai-gateway-provider

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @npmcli/arborist

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest bun-pty

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @silvia-odwyer/photon-node

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest cross-spawn

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest glob

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest google-auth-library

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest gray-matter

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest htmlparser2

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest gitlab-ai-provider

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest ignore

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest immer

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest jsonc-parser

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest mime-types

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest minimatch

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest npm-package-arg

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest semver

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest which

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest turndown

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @valibot/to-json-schema

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest xdg-basedir

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest electron

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest electron-vite

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest venice-ai-sdk-provider

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest sury

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @actions/artifact

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest zod-openapi

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest electron-builder

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @zip.js/zip.js

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest electron-context-menu

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest electron-log

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest electron-store

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest electron-window-state

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest electron-updater

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @hono/standard-validator

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest hono-openapi

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @octokit/auth-app

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest hono

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @octokit/rest

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest js-base64

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @pierre/diffs

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @effect/platform-node-shared

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest jose

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest prettier

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @hey-api/openapi-ts

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @opentui/keymap

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @clack/prompts

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @types/katex

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest dompurify

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @solid-primitives/bounds

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @lydell/node-pty

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest katex

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @shikijs/stream

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest marked-katex-extension

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest morphdom

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest strip-ansi

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest remend

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @slack/bolt

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @types/d3-geo

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @types/d3-scale

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest motion

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @types/topojson-client

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @types/geojson

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @types/topojson-specification

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest d3-geo

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest i18n-iso-countries

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest d3-scale

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest topojson-client

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @aws-sdk/client-athena

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest sst

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest world-atlas

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @aws-sdk/client-firehose

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @storybook/addon-docs

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @storybook/addon-a11y

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @storybook/addon-links

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @storybook/addon-onboarding

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @storybook/addon-vitest

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest storybook

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest clipboardy

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest storybook-solidjs-vite

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest open

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest motion-utils

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest motion-dom

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest opentui-spinner

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @astrojs/markdown-remark

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @astrojs/cloudflare

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @astrojs/solid-js

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @astrojs/starlight

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest astro

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @astrojs/check

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest lang-map

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @fontsource/ibm-plex-mono

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest vscode-languageserver-types

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest toolbeam-docs-theme

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest rehype-autolink-headings

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @types/babel__core

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @octokit/webhooks-types

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @babel/core

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @standard-schema/spec

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest why-is-node-running

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @types/mime-types

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @actions/github

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @types/yargs

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @gitlab/opencode-gitlab-auth

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @modelcontextprotocol/sdk

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @opentelemetry/sdk-trace-node

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @actions/core

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @agentclientprotocol/sdk

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest bonjour-service

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest chokidar

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @octokit/graphql

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest decimal.js

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest opencode-gitlab-auth

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest @types/ws

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest opencode-poe-auth

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest partial-json

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest tree-sitter-powershell

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest tree-sitter-bash

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest vscode-jsonrpc

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest web-tree-sitter

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest yargs

error: UNABLE_TO_VERIFY_LEAF_SIGNATURE downloading package manifest ws

error: ConnectionRefused downloading tarball ghostty-web@github:anomalyco/ghostty-web#513463a6f1190253057e8a3f0dac8f6ee8393553
error: @hey-api/openapi-ts@0.90.10 failed to resolve
error: @tsconfig/node22@catalog: failed to resolve
error: @types/cross-spawn@catalog: failed to resolve
error: @types/node@catalog: failed to resolve
error: @typescript/native-preview@catalog: failed to resolve
error: typescript@catalog: failed to resolve
error: cross-spawn@catalog: failed to resolve
error: @types/bun@catalog: failed to resolve
error: @types/semver@^7.5.8 failed to resolve
error: semver@^7.6.3 failed to resolve
error: @opentui/core@catalog: failed to resolve
error: @opentui/keymap@catalog: failed to resolve
error: @opentui/solid@catalog: failed to resolve
error: @tsconfig/node22@catalog: failed to resolve
error: @types/node@catalog: failed to resolve
error: @typescript/native-preview@catalog: failed to resolve
error: typescript@catalog: failed to resolve
error: @ai-sdk/provider@3.0.8 failed to resolve
error: effect@catalog: failed to resolve
error: zod@catalog: failed to resolve
error: @babel/core@7.28.4 failed to resolve
error: @octokit/webhooks-types@7.6.1 failed to resolve
error: @standard-schema/spec@1.0.0 failed to resolve
error: @tsconfig/bun@catalog: failed to resolve
error: @types/babel__core@7.20.5 failed to resolve
error: @types/bun@catalog: failed to resolve
error: @types/cross-spawn@catalog: failed to resolve
error: @types/mime-types@3.0.1 failed to resolve
error: @types/npm-package-arg@6.1.4 failed to resolve
error: @types/semver@^7.5.8 failed to resolve
error: @types/turndown@5.0.5 failed to resolve
error: @types/yargs@17.0.33 failed to resolve
error: @typescript/native-preview@catalog: failed to resolve
error: drizzle-orm@catalog: failed to resolve
error: prettier@3.6.2 failed to resolve
error: typescript@catalog: failed to resolve
error: vscode-languageserver-types@3.17.5 failed to resolve
error: why-is-node-running@3.2.2 failed to resolve
error: @actions/core@1.11.1 failed to resolve
error: @actions/github@6.0.1 failed to resolve
error: @agentclientprotocol/sdk@0.21.0 failed to resolve
error: @ai-sdk/alibaba@1.0.17 failed to resolve
error: @ai-sdk/amazon-bedrock@4.0.112 failed to resolve
error: @ai-sdk/anthropic@3.0.82 failed to resolve
error: @ai-sdk/azure@3.0.49 failed to resolve
error: @ai-sdk/cerebras@2.0.41 failed to resolve
error: @ai-sdk/cohere@3.0.27 failed to resolve
error: @ai-sdk/deepinfra@2.0.41 failed to resolve
error: @ai-sdk/gateway@3.0.104 failed to resolve
error: @ai-sdk/google@3.0.73 failed to resolve
error: @ai-sdk/google-vertex@4.0.128 failed to resolve
error: @ai-sdk/groq@3.0.31 failed to resolve
error: @ai-sdk/mistral@3.0.27 failed to resolve
error: @ai-sdk/openai@3.0.53 failed to resolve
error: @ai-sdk/openai-compatible@2.0.41 failed to resolve
error: @ai-sdk/perplexity@3.0.26 failed to resolve
error: @ai-sdk/provider@3.0.8 failed to resolve
error: @ai-sdk/togetherai@2.0.41 failed to resolve
error: @ai-sdk/vercel@2.0.39 failed to resolve
error: @ai-sdk/xai@3.0.82 failed to resolve
error: @aws-sdk/credential-providers@3.1057.0 failed to resolve
error: @clack/prompts@1.0.0-alpha.1 failed to resolve
error: @effect/opentelemetry@catalog: failed to resolve
error: @effect/platform-node@catalog: failed to resolve
error: @ff-labs/fff-bun@0.9.4 failed to resolve
error: @gitlab/opencode-gitlab-auth@1.3.3 failed to resolve
error: @modelcontextprotocol/sdk@1.29.0 failed to resolve
error: @octokit/graphql@9.0.2 failed to resolve
error: @octokit/rest@catalog: failed to resolve
error: @openauthjs/openauth@catalog: failed to resolve
error: @openrouter/ai-sdk-provider@2.9.0 failed to resolve
error: @opentelemetry/api@1.9.0 failed to resolve
error: @opentelemetry/context-async-hooks@2.6.1 failed to resolve
error: @opentelemetry/exporter-trace-otlp-http@0.214.0 failed to resolve
error: @opentelemetry/sdk-trace-base@2.6.1 failed to resolve
error: @opentelemetry/sdk-trace-node@2.6.1 failed to resolve
error: @opentui/core@catalog: failed to resolve
error: @opentui/keymap@catalog: failed to resolve
error: @opentui/solid@catalog: failed to resolve
error: @parcel/watcher@2.5.1 failed to resolve
error: @pierre/diffs@catalog: failed to resolve
error: @silvia-odwyer/photon-node@0.3.4 failed to resolve
error: @solid-primitives/event-bus@1.1.2 failed to resolve
error: @solid-primitives/scheduled@1.5.2 failed to resolve
error: @standard-schema/spec@1.0.0 failed to resolve
error: @types/ws@8.18.1 failed to resolve
error: @zip.js/zip.js@2.7.62 failed to resolve
error: ai@catalog: failed to resolve
error: ai-gateway-provider@3.1.2 failed to resolve
error: bonjour-service@1.3.0 failed to resolve
error: chokidar@4.0.3 failed to resolve
error: cross-spawn@catalog: failed to resolve
error: decimal.js@10.5.0 failed to resolve
error: diff@catalog: failed to resolve
error: drizzle-orm@catalog: failed to resolve
error: effect@catalog: failed to resolve
error: fuzzysort@3.1.0 failed to resolve
error: gitlab-ai-provider@6.9.3 failed to resolve
error: glob@13.0.5 failed to resolve
error: google-auth-library@10.5.0 failed to resolve
error: gray-matter@4.0.3 failed to resolve
error: htmlparser2@8.0.2 failed to resolve
error: ignore@7.0.5 failed to resolve
error: immer@11.1.4 failed to resolve
error: jsonc-parser@3.3.1 failed to resolve
error: mime-types@3.0.2 failed to resolve
error: minimatch@10.0.3 failed to resolve
error: npm-package-arg@13.0.2 failed to resolve
error: open@10.1.2 failed to resolve
error: opencode-gitlab-auth@2.1.0 failed to resolve
error: opencode-poe-auth@0.0.1 failed to resolve
error: opentui-spinner@catalog: failed to resolve
error: partial-json@0.1.7 failed to resolve
error: remeda@catalog: failed to resolve
error: semver@^7.6.3 failed to resolve
error: solid-js@catalog: failed to resolve
error: strip-ansi@7.1.2 failed to resolve
error: tree-sitter-bash@0.25.0 failed to resolve
error: tree-sitter-powershell@0.25.10 failed to resolve
error: turndown@7.2.0 failed to resolve
error: ulid@catalog: failed to resolve
error: venice-ai-sdk-provider@2.0.2 failed to resolve
error: vscode-jsonrpc@8.2.1 failed to resolve
error: web-tree-sitter@0.25.10 failed to resolve
error: ws@8.21.0 failed to resolve
error: xdg-basedir@5.1.0 failed to resolve
error: yargs@18.0.0 failed to resolve
error: zod@catalog: failed to resolve
error: @tsconfig/bun@catalog: failed to resolve
error: @types/bun@catalog: failed to resolve
error: @typescript/native-preview@catalog: failed to resolve
error: @opentui/core@catalog: failed to resolve
error: @opentui/keymap@catalog: failed to resolve
error: @opentui/solid@catalog: failed to resolve
error: clipboardy@4.0.0 failed to resolve
error: diff@catalog: failed to resolve
error: effect@catalog: failed to resolve
error: fuzzysort@catalog: failed to resolve
error: open@10.1.2 failed to resolve
error: opentui-spinner@catalog: failed to resolve
error: remeda@catalog: failed to resolve
error: solid-js@catalog: failed to resolve
error: strip-ansi@7.1.2 failed to resolve
error: @solidjs/meta@catalog: failed to resolve
error: @tailwindcss/vite@catalog: failed to resolve
error: @tsconfig/node22@catalog: failed to resolve
error: @types/bun@catalog: failed to resolve
error: @types/katex@0.16.7 failed to resolve
error: @types/luxon@catalog: failed to resolve
error: @typescript/native-preview@catalog: failed to resolve
error: solid-js@catalog: failed to resolve
error: tailwindcss@catalog: failed to resolve
error: tw-animate-css@1.4.0 failed to resolve
error: typescript@catalog: failed to resolve
error: vite@catalog: failed to resolve
error: vite-plugin-icons-spritesheet@3.0.1 failed to resolve
error: vite-plugin-solid@catalog: failed to resolve
error: @kobalte/core@catalog: failed to resolve
error: @pierre/diffs@catalog: failed to resolve
error: @shikijs/stream@catalog: failed to resolve
error: @shikijs/transformers@3.9.2 failed to resolve
error: @solid-primitives/bounds@0.1.3 failed to resolve
error: @solid-primitives/event-listener@2.4.5 failed to resolve
error: @solid-primitives/media@2.3.3 failed to resolve
error: @solid-primitives/resize-observer@2.1.3 failed to resolve
error: diff@catalog: failed to resolve
error: dompurify@3.3.1 failed to resolve
error: fuzzysort@catalog: failed to resolve
error: katex@0.16.27 failed to resolve
error: luxon@catalog: failed to resolve
error: marked@catalog: failed to resolve
error: marked-katex-extension@5.1.6 failed to resolve
error: marked-shiki@catalog: failed to resolve
error: morphdom@2.7.8 failed to resolve
error: motion@12.34.5 failed to resolve
error: motion-dom@12.34.3 failed to resolve
error: motion-utils@12.29.2 failed to resolve
error: remeda@catalog: failed to resolve
error: remend@catalog: failed to resolve
error: shiki@catalog: failed to resolve
error: solid-list@catalog: failed to resolve
error: strip-ansi@7.1.2 failed to resolve
error: @parcel/watcher-darwin-arm64@2.5.1 failed to resolve
error: @parcel/watcher-darwin-x64@2.5.1 failed to resolve
error: @parcel/watcher-linux-arm64-glibc@2.5.1 failed to resolve
error: @parcel/watcher-linux-arm64-musl@2.5.1 failed to resolve
error: @parcel/watcher-linux-x64-glibc@2.5.1 failed to resolve
error: @parcel/watcher-linux-x64-musl@2.5.1 failed to resolve
error: @parcel/watcher-win32-arm64@2.5.1 failed to resolve
error: @parcel/watcher-win32-x64@2.5.1 failed to resolve
error: @tsconfig/bun@catalog: failed to resolve
error: @types/bun@catalog: failed to resolve
error: @types/cross-spawn@catalog: failed to resolve
error: @types/node@catalog: failed to resolve
error: @types/npm-package-arg@6.1.4 failed to resolve
error: @types/npmcli__arborist@6.3.3 failed to resolve
error: @types/semver@catalog: failed to resolve
error: @types/turndown@5.0.5 failed to resolve
error: @types/which@3.0.4 failed to resolve
error: drizzle-kit@catalog: failed to resolve
error: @ai-sdk/alibaba@1.0.17 failed to resolve
error: @ai-sdk/amazon-bedrock@4.0.112 failed to resolve
error: @ai-sdk/anthropic@3.0.82 failed to resolve
error: @ai-sdk/azure@3.0.49 failed to resolve
error: @ai-sdk/cerebras@2.0.41 failed to resolve
error: @ai-sdk/cohere@3.0.27 failed to resolve
error: @ai-sdk/deepinfra@2.0.41 failed to resolve
error: @ai-sdk/gateway@3.0.104 failed to resolve
error: @ai-sdk/google@3.0.73 failed to resolve
error: @ai-sdk/google-vertex@4.0.128 failed to resolve
error: @ai-sdk/groq@3.0.31 failed to resolve
error: @ai-sdk/mistral@3.0.27 failed to resolve
error: @ai-sdk/openai@3.0.53 failed to resolve
error: @ai-sdk/openai-compatible@2.0.41 failed to resolve
error: @ai-sdk/perplexity@3.0.26 failed to resolve
error: @ai-sdk/provider@3.0.8 failed to resolve
error: @ai-sdk/provider-utils@4.0.23 failed to resolve
error: @ai-sdk/togetherai@2.0.41 failed to resolve
error: @ai-sdk/vercel@2.0.39 failed to resolve
error: @ai-sdk/xai@3.0.82 failed to resolve
error: @aws-sdk/credential-providers@3.1057.0 failed to resolve
error: @effect/opentelemetry@catalog: failed to resolve
error: @effect/platform-node@catalog: failed to resolve
error: @effect/sql-sqlite-bun@catalog: failed to resolve
error: @ff-labs/fff-bun@0.9.4 failed to resolve
error: @lydell/node-pty@catalog: failed to resolve
error: @npmcli/arborist@9.4.0 failed to resolve
error: @npmcli/config@10.8.1 failed to resolve
error: @openrouter/ai-sdk-provider@2.9.0 failed to resolve
error: @opentelemetry/api@1.9.0 failed to resolve
error: @opentelemetry/context-async-hooks@2.6.1 failed to resolve
error: @opentelemetry/exporter-trace-otlp-http@0.214.0 failed to resolve
error: @opentelemetry/sdk-trace-base@2.6.1 failed to resolve
error: @parcel/watcher@2.5.1 failed to resolve
error: @silvia-odwyer/photon-node@0.3.4 failed to resolve
error: ai-gateway-provider@3.1.2 failed to resolve
error: bun-pty@0.4.8 failed to resolve
error: cross-spawn@catalog: failed to resolve
error: drizzle-orm@catalog: failed to resolve
error: effect@catalog: failed to resolve
error: fuzzysort@3.1.0 failed to resolve
error: gitlab-ai-provider@6.9.3 failed to resolve
error: glob@13.0.5 failed to resolve
error: google-auth-library@10.5.0 failed to resolve
error: gray-matter@4.0.3 failed to resolve
error: htmlparser2@8.0.2 failed to resolve
error: ignore@7.0.5 failed to resolve
error: immer@11.1.4 failed to resolve
error: jsonc-parser@3.3.1 failed to resolve
error: mime-types@3.0.2 failed to resolve
error: minimatch@10.2.5 failed to resolve
error: npm-package-arg@13.0.2 failed to resolve
error: semver@^7.6.3 failed to resolve
error: turndown@7.2.0 failed to resolve
error: venice-ai-sdk-provider@2.0.2 failed to resolve
error: which@6.0.1 failed to resolve
error: xdg-basedir@5.1.0 failed to resolve
error: zod@catalog: failed to resolve
error: @tsconfig/bun@catalog: failed to resolve
error: @types/bun@catalog: failed to resolve
error: @typescript/native-preview@catalog: failed to resolve
error: effect@catalog: failed to resolve
error: @clack/prompts@1.0.0-alpha.1 failed to resolve
error: @effect/platform-node@catalog: failed to resolve
error: @tsconfig/bun@catalog: failed to resolve
error: @types/bun@catalog: failed to resolve
error: @typescript/native-preview@catalog: failed to resolve
error: @smithy/eventstream-codec@4.2.14 failed to resolve
error: @smithy/util-utf8@4.2.2 failed to resolve
error: aws4fetch@1.0.20 failed to resolve
error: effect@catalog: failed to resolve
error: @tsconfig/node22@catalog: failed to resolve
error: @types/bun@catalog: failed to resolve
error: @types/node@catalog: failed to resolve
error: @typescript/native-preview@catalog: failed to resolve
error: effect@catalog: failed to resolve
error: typescript@catalog: failed to resolve
error: @effect/platform-node@4.0.0-beta.83 failed to resolve
error: @effect/platform-node-shared@4.0.0-beta.83 failed to resolve
error: @tsconfig/bun@catalog: failed to resolve
error: @types/node@catalog: failed to resolve
error: @typescript/native-preview@catalog: failed to resolve
error: effect@catalog: failed to resolve
error: @effect/sql-sqlite-bun@catalog: failed to resolve
error: @tsconfig/bun@catalog: failed to resolve
error: @types/bun@catalog: failed to resolve
error: @typescript/native-preview@catalog: failed to resolve
error: drizzle-orm@catalog: failed to resolve
error: effect@catalog: failed to resolve
error: @tsconfig/bun@catalog: failed to resolve
error: @types/bun@catalog: failed to resolve
error: @typescript/native-preview@catalog: failed to resolve
error: drizzle-orm@catalog: failed to resolve
error: effect@catalog: failed to resolve
error: @tsconfig/bun@catalog: failed to resolve
error: @types/bun@catalog: failed to resolve
error: @typescript/native-preview@catalog: failed to resolve
error: effect@catalog: failed to resolve
error: @astrojs/check@0.9.6 failed to resolve
error: @types/node@catalog: failed to resolve
error: typescript@catalog: failed to resolve
error: @astrojs/cloudflare@12.6.3 failed to resolve
error: @astrojs/markdown-remark@6.3.1 failed to resolve
error: @astrojs/solid-js@5.1.0 failed to resolve
error: @astrojs/starlight@0.34.3 failed to resolve
error: @fontsource/ibm-plex-mono@5.2.5 failed to resolve
error: @shikijs/transformers@3.20.0 failed to resolve
error: @solid-primitives/resize-observer@2.1.5 failed to resolve
error: @types/luxon@catalog: failed to resolve
error: ai@catalog: failed to resolve
error: astro@5.7.13 failed to resolve
error: diff@catalog: failed to resolve
error: js-base64@3.7.7 failed to resolve
error: lang-map@0.4.0 failed to resolve
error: luxon@catalog: failed to resolve
error: marked@catalog: failed to resolve
error: marked-shiki@catalog: failed to resolve
error: rehype-autolink-headings@7.1.0 failed to resolve
error: remeda@catalog: failed to resolve
error: shiki@catalog: failed to resolve
error: solid-js@catalog: failed to resolve
error: toolbeam-docs-theme@0.4.8 failed to resolve
error: vscode-languageserver-types@3.17.5 failed to resolve
error: @solidjs/meta@catalog: failed to resolve
error: @storybook/addon-a11y@^10.2.13 failed to resolve
error: @storybook/addon-docs@^10.2.13 failed to resolve
error: @storybook/addon-links@^10.2.13 failed to resolve
error: @storybook/addon-onboarding@^10.2.13 failed to resolve
error: @storybook/addon-vitest@^10.2.13 failed to resolve
error: @tailwindcss/vite@catalog: failed to resolve
error: @tsconfig/node22@catalog: failed to resolve
error: @types/node@catalog: failed to resolve
error: @types/react@18.0.25 failed to resolve
error: react@18.2.0 failed to resolve
error: solid-js@catalog: failed to resolve
error: storybook@^10.2.13 failed to resolve
error: storybook-solidjs-vite@^10.0.9 failed to resolve
error: typescript@catalog: failed to resolve
error: vite@catalog: failed to resolve
error: @tsconfig/node22@catalog: failed to resolve
error: @types/bun@catalog: failed to resolve
error: @types/katex@0.16.7 failed to resolve
error: @types/luxon@catalog: failed to resolve
error: @typescript/native-preview@catalog: failed to resolve
error: typescript@catalog: failed to resolve
error: vite@catalog: failed to resolve
error: @kobalte/core@catalog: failed to resolve
error: @pierre/diffs@catalog: failed to resolve
error: @shikijs/stream@catalog: failed to resolve
error: @shikijs/transformers@3.9.2 failed to resolve
error: @solid-primitives/bounds@0.1.3 failed to resolve
error: @solid-primitives/event-listener@2.4.5 failed to resolve
error: @solid-primitives/media@2.3.3 failed to resolve
error: @solid-primitives/resize-observer@2.1.3 failed to resolve
error: @solidjs/meta@catalog: failed to resolve
error: @solidjs/router@catalog: failed to resolve
error: diff@catalog: failed to resolve
error: dompurify@3.3.1 failed to resolve
error: fuzzysort@catalog: failed to resolve
error: katex@0.16.27 failed to resolve
error: luxon@catalog: failed to resolve
error: marked@catalog: failed to resolve
error: marked-katex-extension@5.1.6 failed to resolve
error: marked-shiki@catalog: failed to resolve
error: morphdom@2.7.8 failed to resolve
error: motion@12.34.5 failed to resolve
error: remeda@catalog: failed to resolve
error: remend@catalog: failed to resolve
error: shiki@catalog: failed to resolve
error: solid-js@catalog: failed to resolve
error: solid-list@catalog: failed to resolve
error: strip-ansi@7.1.2 failed to resolve
error: @tsconfig/node22@catalog: failed to resolve
error: @types/bun@catalog: failed to resolve
error: @types/node@catalog: failed to resolve
error: @typescript/native-preview@catalog: failed to resolve
error: typescript@catalog: failed to resolve
error: @aws-sdk/client-firehose@3.933.0 failed to resolve
error: @effect/platform-node@catalog: failed to resolve
error: effect@catalog: failed to resolve
error: sst@catalog: failed to resolve
error: @tsconfig/node22@catalog: failed to resolve
error: @types/bun@catalog: failed to resolve
error: @types/node@catalog: failed to resolve
error: @typescript/native-preview@catalog: failed to resolve
error: drizzle-kit@catalog: failed to resolve
error: typescript@catalog: failed to resolve
error: @aws-sdk/client-athena@3.933.0 failed to resolve
error: @planetscale/database@1.19.0 failed to resolve
error: drizzle-orm@catalog: failed to resolve
error: effect@catalog: failed to resolve
error: sst@catalog: failed to resolve
error: @cloudflare/workers-types@catalog: failed to resolve
error: @types/bun@catalog: failed to resolve
error: @types/d3-geo@3.1.0 failed to resolve
error: @types/d3-scale@4.0.9 failed to resolve
error: @types/geojson@7946.0.16 failed to resolve
error: @types/topojson-client@3.1.5 failed to resolve
error: @types/topojson-specification@1.0.5 failed to resolve
error: @typescript/native-preview@catalog: failed to resolve
error: typescript@catalog: failed to resolve
error: @ibm/plex@6.4.1 failed to resolve
error: @solidjs/meta@catalog: failed to resolve
error: @solidjs/router@catalog: failed to resolve
error: d3-geo@3.1.1 failed to resolve
error: d3-scale@4.0.2 failed to resolve
error: effect@catalog: failed to resolve
error: i18n-iso-countries@7.14.0 failed to resolve
error: nitro@3.0.1-alpha.1 failed to resolve
error: solid-js@catalog: failed to resolve
error: sst@catalog: failed to resolve
error: topojson-client@3.1.0 failed to resolve
error: vite@catalog: failed to resolve
error: world-atlas@2.0.2 failed to resolve
error: @types/node@catalog: failed to resolve
error: @typescript/native-preview@catalog: failed to resolve
error: typescript@catalog: failed to resolve
error: @slack/bolt@^3.17.1 failed to resolve
error: @tsconfig/bun@catalog: failed to resolve
error: @types/bun@catalog: failed to resolve
error: @typescript/native-preview@catalog: failed to resolve
error: effect@catalog: failed to resolve
error: @effect/platform-node@catalog: failed to resolve
error: @tsconfig/bun@catalog: failed to resolve
error: @types/bun@catalog: failed to resolve
error: @typescript/native-preview@catalog: failed to resolve
error: effect@catalog: failed to resolve
error: @tsconfig/bun@catalog: failed to resolve
error: @types/bun@catalog: failed to resolve
error: @typescript/native-preview@catalog: failed to resolve
error: effect@catalog: failed to resolve
error: prettier@3.6.2 failed to resolve
error: @cloudflare/workers-types@catalog: failed to resolve
error: @tsconfig/node22@22.0.2 failed to resolve
error: @types/node@catalog: failed to resolve
error: typescript@catalog: failed to resolve
error: @octokit/auth-app@8.0.1 failed to resolve
error: @octokit/rest@catalog: failed to resolve
error: hono@catalog: failed to resolve
error: jose@6.0.11 failed to resolve
error: @cloudflare/workers-types@catalog: failed to resolve
error: @tailwindcss/vite@catalog: failed to resolve
error: @types/bun@catalog: failed to resolve
error: @types/luxon@catalog: failed to resolve
error: @typescript/native-preview@catalog: failed to resolve
error: tailwindcss@catalog: failed to resolve
error: typescript@catalog: failed to resolve
error: vite@catalog: failed to resolve
error: @hono/standard-validator@catalog: failed to resolve
error: @pierre/diffs@catalog: failed to resolve
error: @solidjs/meta@catalog: failed to resolve
error: @solidjs/router@catalog: failed to resolve
error: aws4fetch@^1.0.20 failed to resolve
error: hono@catalog: failed to resolve
error: hono-openapi@catalog: failed to resolve
error: js-base64@3.7.7 failed to resolve
error: luxon@catalog: failed to resolve
error: nitro@3.0.1-alpha.1 failed to resolve
error: solid-js@catalog: failed to resolve
error: zod@catalog: failed to resolve
error: @actions/artifact@4.0.0 failed to resolve
error: @lydell/node-pty@catalog: failed to resolve
error: @sentry/solid@catalog: failed to resolve
error: @sentry/vite-plugin@catalog: failed to resolve
error: @solid-primitives/i18n@2.2.1 failed to resolve
error: @solid-primitives/storage@catalog: failed to resolve
error: @solidjs/meta@catalog: failed to resolve
error: @solidjs/router@0.15.4 failed to resolve
error: @types/bun@catalog: failed to resolve
error: @types/node@catalog: failed to resolve
error: @typescript/native-preview@catalog: failed to resolve
error: @valibot/to-json-schema@1.6.0 failed to resolve
error: electron@42.3.3 failed to resolve
error: electron-builder@26.15.2 failed to resolve
error: electron-vite@^5 failed to resolve
error: solid-js@catalog: failed to resolve
error: sury@11.0.0-alpha.4 failed to resolve
error: typescript@~5.6.2 failed to resolve
error: vite@catalog: failed to resolve
error: zod-openapi@5.4.6 failed to resolve
error: @zip.js/zip.js@2.7.62 failed to resolve
error: effect@catalog: failed to resolve
error: electron-context-menu@4.1.2 failed to resolve
error: electron-log@^5 failed to resolve
error: electron-store@11.0.2 failed to resolve
error: electron-updater@6.8.9 failed to resolve
error: electron-window-state@^5.0.3 failed to resolve
error: marked@^15 failed to resolve
error: @happy-dom/global-registrator@20.0.11 failed to resolve
error: @playwright/test@catalog: failed to resolve
error: @sentry/vite-plugin@catalog: failed to resolve
error: @tailwindcss/vite@catalog: failed to resolve
error: @tsconfig/bun@1.0.9 failed to resolve
error: @types/bun@catalog: failed to resolve
error: @types/luxon@catalog: failed to resolve
error: @types/node@catalog: failed to resolve
error: @typescript/native-preview@catalog: failed to resolve
error: tw-animate-css@1.4.0 failed to resolve
error: typescript@catalog: failed to resolve
error: vite@catalog: failed to resolve
error: vite-plugin-icons-spritesheet@3.0.1 failed to resolve
error: vite-plugin-solid@catalog: failed to resolve
error: @dnd-kit/abstract@0.5.0 failed to resolve
error: @dnd-kit/dom@0.5.0 failed to resolve
error: @dnd-kit/helpers@0.5.0 failed to resolve
error: @dnd-kit/solid@0.5.0 failed to resolve
error: @kobalte/core@catalog: failed to resolve
error: @pierre/trees@1.0.0-beta.4 failed to resolve
error: @sentry/solid@catalog: failed to resolve
error: @shikijs/transformers@3.9.2 failed to resolve
error: @solid-primitives/active-element@2.1.3 failed to resolve
error: @solid-primitives/audio@1.4.2 failed to resolve
error: @solid-primitives/event-bus@1.1.2 failed to resolve
error: @solid-primitives/event-listener@2.4.5 failed to resolve
error: @solid-primitives/i18n@2.2.1 failed to resolve
error: @solid-primitives/media@2.3.3 failed to resolve
error: @solid-primitives/resize-observer@2.1.5 failed to resolve
error: @solid-primitives/scheduled@1.5.3 failed to resolve
error: @solid-primitives/scroll@2.1.3 failed to resolve
error: @solid-primitives/storage@catalog: failed to resolve
error: @solid-primitives/timer@1.4.4 failed to resolve
error: @solid-primitives/websocket@1.3.1 failed to resolve
error: @solidjs/meta@catalog: failed to resolve
error: @solidjs/router@catalog: failed to resolve
error: @tanstack/solid-query@5.91.4 failed to resolve
error: @tanstack/solid-virtual@catalog: failed to resolve
error: @thisbeyond/solid-dnd@0.7.5 failed to resolve
error: diff@catalog: failed to resolve
error: effect@catalog: failed to resolve
error: fuzzysort@catalog: failed to resolve
error: ghostty-web@github:anomalyco/ghostty-web#513463a6f1190253057e8a3f0dac8f6ee8393553 failed to resolve
error: luxon@catalog: failed to resolve
error: marked@catalog: failed to resolve
error: marked-shiki@catalog: failed to resolve
error: remeda@catalog: failed to resolve
error: shiki@catalog: failed to resolve
error: solid-js@catalog: failed to resolve
error: solid-list@catalog: failed to resolve
error: tailwindcss@catalog: failed to resolve
error: @types/bun@catalog: failed to resolve
error: @typescript/native-preview@catalog: failed to resolve
error: typescript@catalog: failed to resolve
error: wrangler@4.50.0 failed to resolve
error: @cloudflare/vite-plugin@1.15.2 failed to resolve
error: @solidjs/meta@catalog: failed to resolve
error: @solidjs/router@catalog: failed to resolve
error: nitro@3.0.1-alpha.1 failed to resolve
error: solid-js@catalog: failed to resolve
error: vite@catalog: failed to resolve
error: @cloudflare/workers-types@catalog: failed to resolve
error: @tsconfig/node22@22.0.2 failed to resolve
error: @types/bun@catalog: failed to resolve
error: @types/node@catalog: failed to resolve
error: @typescript/native-preview@catalog: failed to resolve
error: drizzle-kit@catalog: failed to resolve
error: mysql2@3.14.4 failed to resolve
error: typescript@catalog: failed to resolve
error: @aws-sdk/client-sts@3.782.0 failed to resolve
error: @jsx-email/render@1.1.1 failed to resolve
error: @planetscale/database@1.19.0 failed to resolve
error: aws4fetch@1.0.20 failed to resolve
error: drizzle-orm@catalog: failed to resolve
error: postgres@3.4.7 failed to resolve
error: stripe@18.0.0 failed to resolve
error: ulid@catalog: failed to resolve
error: zod@catalog: failed to resolve
error: @cloudflare/workers-types@catalog: failed to resolve
error: @tsconfig/node22@22.0.2 failed to resolve
error: @types/node@catalog: failed to resolve
error: cloudflare@5.2.0 failed to resolve
error: @cloudflare/workers-types@catalog: failed to resolve
error: @jsx-email/all@2.2.3 failed to resolve
error: @jsx-email/cli@1.4.3 failed to resolve
error: @tsconfig/bun@1.0.9 failed to resolve
error: @types/react@18.0.25 failed to resolve
error: react@18.2.0 failed to resolve
error: solid-js@catalog: failed to resolve
error: @cloudflare/workers-types@catalog: failed to resolve
error: @tsconfig/node22@22.0.2 failed to resolve
error: @types/node@catalog: failed to resolve
error: @typescript/native-preview@catalog: failed to resolve
error: openai@5.11.0 failed to resolve
error: typescript@catalog: failed to resolve
error: @ai-sdk/anthropic@3.0.82 failed to resolve
error: @ai-sdk/openai@3.0.48 failed to resolve
error: @ai-sdk/openai-compatible@2.0.37 failed to resolve
error: @openauthjs/openauth@0.0.0-20250322224806 failed to resolve
error: ai@catalog: failed to resolve
error: zod@catalog: failed to resolve
error: @types/bun@catalog: failed to resolve
error: @typescript/native-preview@catalog: failed to resolve
error: @webgpu/types@0.1.54 failed to resolve
error: typescript@catalog: failed to resolve
error: wrangler@4.50.0 failed to resolve
error: @cloudflare/vite-plugin@1.15.2 failed to resolve
error: @ibm/plex@6.4.1 failed to resolve
error: @jsx-email/render@1.1.1 failed to resolve
error: @kobalte/core@catalog: failed to resolve
error: @openauthjs/openauth@catalog: failed to resolve
error: @smithy/eventstream-codec@4.2.7 failed to resolve
error: @smithy/util-utf8@4.2.0 failed to resolve
error: @solidjs/meta@catalog: failed to resolve
error: @solidjs/router@catalog: failed to resolve
error: @stripe/stripe-js@8.6.1 failed to resolve
error: @upstash/redis@1.38.0 failed to resolve
error: chart.js@4.5.1 failed to resolve
error: nitro@3.0.1-alpha.1 failed to resolve
error: solid-js@catalog: failed to resolve
error: solid-list@0.3.0 failed to resolve
error: solid-stripe@0.8.1 failed to resolve
error: vite@catalog: failed to resolve
error: zod@catalog: failed to resolve
error: @tsconfig/bun@catalog: failed to resolve
error: @types/bun@catalog: failed to resolve
error: @typescript/native-preview@catalog: failed to resolve
error: @effect/platform-node@catalog: failed to resolve
error: @opentui/core@catalog: failed to resolve
error: @opentui/solid@catalog: failed to resolve
error: @parcel/watcher@2.5.1 failed to resolve
error: effect@catalog: failed to resolve
error: solid-js@catalog: failed to resolve
PS C:\Users\b30080604\Desktop\opencode_test-codex-kv-retention-analysis> $env:OPENCODE_KV_TRACE_DIR = Join-Path (Get-Location).Path "kv-study-output\run-001"
PS C:\Users\b30080604\Desktop\opencode_test-codex-kv-retention-analysis> $env:OPENCODE_KV_RUN_ID = "run-001"
PS C:\Users\b30080604\Desktop\opencode_test-codex-kv-retention-analysis> $env:OPENCODE_EXPERIMENTAL = "false"
PS C:\Users\b30080604\Desktop\opencode_test-codex-kv-retention-analysis> $env:OPENCODE_EXPERIMENTAL_NATIVE_LLM = "false"

PS C:\Users\b30080604\Desktop\opencode_test-codex-kv-retention-analysis>
PS C:\Users\b30080604\Desktop\opencode_test-codex-kv-retention-analysis> bun run dev
$ bun run --cwd packages/opencode --conditions=browser src/index.ts
error: ConnectionRefused downloading package manifest @opentui/solid

error: preload not found "@opentui/solid/preload"
error: script "dev" exited with code 1
```
