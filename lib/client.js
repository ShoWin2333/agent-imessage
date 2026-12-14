window.__ModuleLoader__.load({id:"@showin2333/dsh-plugin-channels",factory(require){var module={exports:{}};var exports=module.exports;
"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/client/index.tsx
var index_exports = {};
__export(index_exports, {
  apply: () => apply,
  inject: () => inject
});
module.exports = __toCommonJS(index_exports);

// lib/typert.remote-client.js
var import_zod = require("zod");

// node_modules/.pnpm/@deepseek-ai+dsh-typert-protocol@0.2.3-alpha.2_@deepseek-ai+cordis@4.2.0-alpha.1_@deeps_6153b0a06151bba505d5f32876686bf8/node_modules/@deepseek-ai/dsh-typert-protocol/lib/types/remote-info.js
function createTypertRemoteInfo(spec, zod) {
  return new RemoteInfo(spec, zod);
}
var RemoteInfo = class {
  spec;
  zod;
  index;
  constructor(spec, zod) {
    this.spec = spec;
    this.zod = zod;
  }
  get package() {
    return this.spec.package;
  }
  get descriptors() {
    return this.resolve().descriptors;
  }
  get methods() {
    return this.resolve().methods;
  }
  resolve() {
    if (this.index !== void 0)
      return this.index;
    const zod = this.zod;
    const descriptors = [];
    const methods = /* @__PURE__ */ Object.create(null);
    for (const [endpoint, definition] of Object.entries(this.spec.methods)) {
      const separator = endpoint.indexOf("/");
      const namespace = endpoint.slice(0, separator);
      const method = endpoint.slice(separator + 1);
      const parameters = definition.parameters.map((parameter) => ({ ...parameter, wire: parameter.wire ?? parameter.name }));
      const descriptor = {
        ...definition,
        id: `${this.spec.package}#${endpoint}`,
        namespace,
        method,
        parameters,
        result: definition.result.description === void 0 ? definition.result : new ResultValue(definition.result)
      };
      if (definition.invocation.kind === "direct") {
        const inputs = [];
        const direct = Object.assign(descriptor, {
          input(options) {
            const strict = options?.strict === true;
            return inputs[strict ? 1 : 0] ??= new NamedInput(parameters, strict, zod);
          },
          invoke(remote, input, signal) {
            const named = input;
            const values = parameters.map((parameter) => named[parameter.wire]);
            if (definition.cancellation !== void 0)
              values.push(signal);
            const receiver = Reflect.get(remote, namespace);
            const call = Reflect.get(receiver, method);
            return call.apply(receiver, values);
          }
        });
        methods[endpoint] = direct;
      }
      descriptors.push(descriptor);
    }
    return this.index = { descriptors, methods };
  }
};
function optional(parameter) {
  return parameter.source === "json" && parameter.acceptsUndefined === true;
}
var NamedInput = class {
  parameters;
  strict;
  zod;
  schema;
  projection;
  constructor(parameters, strict, zod) {
    this.parameters = parameters;
    this.strict = strict;
    this.zod = zod;
  }
  codec(parameter) {
    return this.strict ? parameter.strictCodec : parameter.codec;
  }
  create = () => this.schema ??= this.zod.strictObject(Object.fromEntries(this.parameters.map((parameter) => {
    const value = this.codec(parameter).create();
    return [parameter.wire, optional(parameter) ? value.optional() : value.nonoptional()];
  })));
  get jsonSchema() {
    return this.project().jsonSchema;
  }
  get jsonSchemaError() {
    return this.project().jsonSchemaError;
  }
  project() {
    if (this.projection !== void 0)
      return this.projection;
    const unavailable = this.parameters.find((parameter) => this.codec(parameter).jsonSchema === void 0);
    if (unavailable !== void 0) {
      return this.projection = { jsonSchemaError: this.codec(unavailable).jsonSchemaError ?? `No JSON Schema for parameter ${unavailable.wire}` };
    }
    return this.projection = {
      jsonSchema: {
        type: "object",
        properties: Object.fromEntries(this.parameters.map((parameter) => [parameter.wire, {
          ...this.codec(parameter).jsonSchema,
          ...parameter.description === void 0 ? {} : { description: parameter.description }
        }])),
        required: this.parameters.filter((parameter) => !optional(parameter)).map((parameter) => parameter.wire),
        additionalProperties: false
      }
    };
  }
};
var ResultValue = class {
  spec;
  projection;
  constructor(spec) {
    this.spec = spec;
  }
  get mode() {
    return this.spec.mode;
  }
  get typeSymbol() {
    return this.spec.typeSymbol;
  }
  get create() {
    return this.spec.create;
  }
  get decode() {
    return this.spec.decode;
  }
  get encode() {
    return this.spec.encode;
  }
  get description() {
    return this.spec.description;
  }
  get jsonSchemaError() {
    return this.spec.jsonSchemaError;
  }
  get jsonSchema() {
    if (this.projection === void 0) {
      const schema = this.spec.jsonSchema;
      this.projection = { value: schema === void 0 ? void 0 : { ...schema, description: this.spec.description } };
    }
    return this.projection.value;
  }
};

// lib/typert.remote-client.js
var _showin2333_dsh_plugin_channels_channelProjects_status_result$schema$value;
var _showin2333_dsh_plugin_channels_channelProjects_status_result$schema = () => _showin2333_dsh_plugin_channels_channelProjects_status_result$schema$value ??= import_zod.z.object({
  "projects": import_zod.z.array(import_zod.z.object({
    "id": import_zod.z.string(),
    "cwd": import_zod.z.string(),
    "title": import_zod.z.string(),
    "bindingIds": import_zod.z.array(import_zod.z.string())
  })),
  "pending": import_zod.z.array(import_zod.z.string()),
  "errors": import_zod.z.array(import_zod.z.object({
    "bindingId": import_zod.z.string(),
    "code": import_zod.z.string()
  }))
});
var _showin2333_dsh_plugin_channels_channels_bindings_result$schema$value;
var _showin2333_dsh_plugin_channels_channels_bindings_result$schema = () => _showin2333_dsh_plugin_channels_channels_bindings_result$schema$value ??= import_zod.z.array(import_zod.z.object({
  "id": import_zod.z.string(),
  "enabled": import_zod.z.boolean(),
  "cwd": import_zod.z.string(),
  "channel": import_zod.z.union([import_zod.z.object({
    "id": import_zod.z.string(),
    "kind": import_zod.z.literal("imessage"),
    "projectId": import_zod.z.string(),
    "senderPhoneNumber": import_zod.z.string(),
    "assignedPhoneNumber": import_zod.z.string()
  }), import_zod.z.object({
    "id": import_zod.z.string(),
    "kind": import_zod.z.literal("telegram"),
    "botId": import_zod.z.string(),
    "ownerUserId": import_zod.z.string()
  }), import_zod.z.object({
    "id": import_zod.z.string(),
    "kind": import_zod.z.literal("weixin"),
    "accountId": import_zod.z.string()
  }), import_zod.z.object({
    "id": import_zod.z.string(),
    "kind": import_zod.z.literal("qqbot"),
    "appId": import_zod.z.string(),
    "ownerUserId": import_zod.z.string(),
    "streaming": import_zod.z.boolean(),
    "showToolResults": import_zod.z.boolean(),
    "sendPresentedFiles": import_zod.z.boolean(),
    "maxFiles": import_zod.z.number(),
    "externalTurns": import_zod.z.union([import_zod.z.literal("off"), import_zod.z.literal("c2c")]),
    "visionProvider": import_zod.z.union([import_zod.z.undefined(), import_zod.z.string()]).optional(),
    "visionModel": import_zod.z.union([import_zod.z.undefined(), import_zod.z.string()]).optional()
  })]),
  "credentialRef": import_zod.z.string(),
  "permissionPreset": import_zod.z.string(),
  "model": import_zod.z.union([import_zod.z.undefined(), import_zod.z.object({
    "provider": import_zod.z.string(),
    "model": import_zod.z.string(),
    "reasoningEffort": import_zod.z.union([import_zod.z.undefined(), import_zod.z.string()]).optional()
  })]).optional(),
  "weixin": import_zod.z.union([import_zod.z.undefined(), import_zod.z.object({
    "ownerUserId": import_zod.z.string(),
    "baseUrl": import_zod.z.string()
  })]).optional()
}));
var _showin2333_dsh_plugin_channels_channels_status_result$schema$value;
var _showin2333_dsh_plugin_channels_channels_status_result$schema = () => _showin2333_dsh_plugin_channels_channels_status_result$schema$value ??= import_zod.z.object({
  "bindings": import_zod.z.array(import_zod.z.object({
    "id": import_zod.z.string(),
    "phase": import_zod.z.string(),
    "error": import_zod.z.string().optional()
  })),
  "configError": import_zod.z.string().optional()
});
var _showin2333_dsh_plugin_channels_channels_statusStream_result$schema$value;
var _showin2333_dsh_plugin_channels_channels_statusStream_result$schema = () => _showin2333_dsh_plugin_channels_channels_statusStream_result$schema$value ??= import_zod.z.object({
  "bindings": import_zod.z.array(import_zod.z.object({
    "id": import_zod.z.string(),
    "phase": import_zod.z.string(),
    "error": import_zod.z.string().optional()
  })),
  "configError": import_zod.z.string().optional()
});
var _showin2333_dsh_plugin_channels_qqBotSetup_cancel_parameter_0$schema$value;
var _showin2333_dsh_plugin_channels_qqBotSetup_cancel_parameter_0$schema = () => _showin2333_dsh_plugin_channels_qqBotSetup_cancel_parameter_0$schema$value ??= import_zod.z.string();
var _showin2333_dsh_plugin_channels_qqBotSetup_cancel_result$schema$value;
var _showin2333_dsh_plugin_channels_qqBotSetup_cancel_result$schema = () => _showin2333_dsh_plugin_channels_qqBotSetup_cancel_result$schema$value ??= import_zod.z.void();
var _showin2333_dsh_plugin_channels_qqBotSetup_credentialStatus_parameter_0$schema$value;
var _showin2333_dsh_plugin_channels_qqBotSetup_credentialStatus_parameter_0$schema = () => _showin2333_dsh_plugin_channels_qqBotSetup_credentialStatus_parameter_0$schema$value ??= import_zod.z.string();
var _showin2333_dsh_plugin_channels_qqBotSetup_credentialStatus_result$schema$value;
var _showin2333_dsh_plugin_channels_qqBotSetup_credentialStatus_result$schema = () => _showin2333_dsh_plugin_channels_qqBotSetup_credentialStatus_result$schema$value ??= import_zod.z.object({
  "configured": import_zod.z.boolean(),
  "writable": import_zod.z.boolean(),
  "source": import_zod.z.string().optional()
});
var _showin2333_dsh_plugin_channels_qqBotSetup_runtime_result$schema$value;
var _showin2333_dsh_plugin_channels_qqBotSetup_runtime_result$schema = () => _showin2333_dsh_plugin_channels_qqBotSetup_runtime_result$schema$value ??= import_zod.z.object({
  "version": import_zod.z.string(),
  "startedAt": import_zod.z.string()
});
var _showin2333_dsh_plugin_channels_qqBotSetup_saveCredential_parameter_0$schema$value;
var _showin2333_dsh_plugin_channels_qqBotSetup_saveCredential_parameter_0$schema = () => _showin2333_dsh_plugin_channels_qqBotSetup_saveCredential_parameter_0$schema$value ??= import_zod.z.string();
var _showin2333_dsh_plugin_channels_qqBotSetup_saveCredential_parameter_1$schema$value;
var _showin2333_dsh_plugin_channels_qqBotSetup_saveCredential_parameter_1$schema = () => _showin2333_dsh_plugin_channels_qqBotSetup_saveCredential_parameter_1$schema$value ??= import_zod.z.string();
var _showin2333_dsh_plugin_channels_qqBotSetup_saveCredential_result$schema$value;
var _showin2333_dsh_plugin_channels_qqBotSetup_saveCredential_result$schema = () => _showin2333_dsh_plugin_channels_qqBotSetup_saveCredential_result$schema$value ??= import_zod.z.void();
var _showin2333_dsh_plugin_channels_qqBotSetup_start_parameter_0$schema$value;
var _showin2333_dsh_plugin_channels_qqBotSetup_start_parameter_0$schema = () => _showin2333_dsh_plugin_channels_qqBotSetup_start_parameter_0$schema$value ??= import_zod.z.string();
var _showin2333_dsh_plugin_channels_qqBotSetup_start_result$schema$value;
var _showin2333_dsh_plugin_channels_qqBotSetup_start_result$schema = () => _showin2333_dsh_plugin_channels_qqBotSetup_start_result$schema$value ??= import_zod.z.object({
  "id": import_zod.z.string(),
  "phase": import_zod.z.union([import_zod.z.literal("waiting"), import_zod.z.literal("saving"), import_zod.z.literal("complete"), import_zod.z.literal("failed"), import_zod.z.literal("cancelled")]),
  "url": import_zod.z.string().optional(),
  "qrSvg": import_zod.z.string().optional(),
  "appId": import_zod.z.string().optional(),
  "ownerUserId": import_zod.z.string().optional(),
  "credentialRef": import_zod.z.string().optional()
});
var _showin2333_dsh_plugin_channels_qqBotSetup_status_parameter_0$schema$value;
var _showin2333_dsh_plugin_channels_qqBotSetup_status_parameter_0$schema = () => _showin2333_dsh_plugin_channels_qqBotSetup_status_parameter_0$schema$value ??= import_zod.z.string();
var _showin2333_dsh_plugin_channels_qqBotSetup_status_result$schema$value;
var _showin2333_dsh_plugin_channels_qqBotSetup_status_result$schema = () => _showin2333_dsh_plugin_channels_qqBotSetup_status_result$schema$value ??= import_zod.z.object({
  "id": import_zod.z.string(),
  "phase": import_zod.z.union([import_zod.z.literal("waiting"), import_zod.z.literal("saving"), import_zod.z.literal("complete"), import_zod.z.literal("failed"), import_zod.z.literal("cancelled")]),
  "url": import_zod.z.string().optional(),
  "qrSvg": import_zod.z.string().optional(),
  "appId": import_zod.z.string().optional(),
  "ownerUserId": import_zod.z.string().optional(),
  "credentialRef": import_zod.z.string().optional()
});
var _showin2333_dsh_plugin_channels_qqBotSetup_cancel_parameter_0_strict$schema$value;
var _showin2333_dsh_plugin_channels_qqBotSetup_cancel_parameter_0_strict$schema = () => _showin2333_dsh_plugin_channels_qqBotSetup_cancel_parameter_0_strict$schema$value ??= import_zod.z.string();
var _showin2333_dsh_plugin_channels_qqBotSetup_credentialStatus_parameter_0_strict$schema$value;
var _showin2333_dsh_plugin_channels_qqBotSetup_credentialStatus_parameter_0_strict$schema = () => _showin2333_dsh_plugin_channels_qqBotSetup_credentialStatus_parameter_0_strict$schema$value ??= import_zod.z.string();
var _showin2333_dsh_plugin_channels_qqBotSetup_saveCredential_parameter_0_strict$schema$value;
var _showin2333_dsh_plugin_channels_qqBotSetup_saveCredential_parameter_0_strict$schema = () => _showin2333_dsh_plugin_channels_qqBotSetup_saveCredential_parameter_0_strict$schema$value ??= import_zod.z.string();
var _showin2333_dsh_plugin_channels_qqBotSetup_saveCredential_parameter_1_strict$schema$value;
var _showin2333_dsh_plugin_channels_qqBotSetup_saveCredential_parameter_1_strict$schema = () => _showin2333_dsh_plugin_channels_qqBotSetup_saveCredential_parameter_1_strict$schema$value ??= import_zod.z.string();
var _showin2333_dsh_plugin_channels_qqBotSetup_start_parameter_0_strict$schema$value;
var _showin2333_dsh_plugin_channels_qqBotSetup_start_parameter_0_strict$schema = () => _showin2333_dsh_plugin_channels_qqBotSetup_start_parameter_0_strict$schema$value ??= import_zod.z.string();
var _showin2333_dsh_plugin_channels_qqBotSetup_status_parameter_0_strict$schema$value;
var _showin2333_dsh_plugin_channels_qqBotSetup_status_parameter_0_strict$schema = () => _showin2333_dsh_plugin_channels_qqBotSetup_status_parameter_0_strict$schema$value ??= import_zod.z.string();
var TYPERT_REMOTE = createTypertRemoteInfo({
  package: "@showin2333/dsh-plugin-channels",
  methods: {
    "channelProjects/status": {
      service: "channelProjectsController",
      invocation: { kind: "direct" },
      parameters: [],
      result: {
        mode: "strict",
        typeSymbol: "@showin2333/dsh-plugin-channels/project-groups#ProjectGroupStatus",
        create: _showin2333_dsh_plugin_channels_channelProjects_status_result$schema,
        jsonSchema: { "type": "object", "properties": { "projects": { "type": "array", "items": { "type": "object", "properties": { "id": { "type": "string" }, "cwd": { "type": "string" }, "title": { "type": "string" }, "bindingIds": { "type": "array", "items": { "type": "string" } } }, "required": ["id", "cwd", "title", "bindingIds"], "additionalProperties": true } }, "pending": { "type": "array", "items": { "type": "string" } }, "errors": { "type": "array", "items": { "type": "object", "properties": { "bindingId": { "type": "string" }, "code": { "type": "string" } }, "required": ["bindingId", "code"], "additionalProperties": true } } }, "required": ["projects", "pending", "errors"], "additionalProperties": true }
      },
      sourceLocation: { "file": "packages/dsh-channels/src/plugin/project-groups.ts", "line": 101, "column": 3 }
    },
    "channels/bindings": {
      service: "channelsController",
      invocation: { kind: "direct" },
      parameters: [],
      result: {
        mode: "strict",
        typeSymbol: "@showin2333/dsh-plugin-channels#channels/bindings:result",
        create: _showin2333_dsh_plugin_channels_channels_bindings_result$schema,
        jsonSchema: { "type": "array", "items": { "type": "object", "properties": { "id": { "type": "string" }, "enabled": { "type": "boolean" }, "cwd": { "type": "string" }, "channel": { "oneOf": [{ "type": "object", "properties": { "id": { "type": "string" }, "kind": { "type": "string", "const": "imessage" }, "projectId": { "type": "string" }, "senderPhoneNumber": { "type": "string" }, "assignedPhoneNumber": { "type": "string" } }, "required": ["id", "kind", "projectId", "senderPhoneNumber", "assignedPhoneNumber"], "additionalProperties": true }, { "type": "object", "properties": { "id": { "type": "string" }, "kind": { "type": "string", "const": "telegram" }, "botId": { "type": "string" }, "ownerUserId": { "type": "string" } }, "required": ["id", "kind", "botId", "ownerUserId"], "additionalProperties": true }, { "type": "object", "properties": { "id": { "type": "string" }, "kind": { "type": "string", "const": "weixin" }, "accountId": { "type": "string" } }, "required": ["id", "kind", "accountId"], "additionalProperties": true }, { "type": "object", "properties": { "id": { "type": "string" }, "kind": { "type": "string", "const": "qqbot" }, "appId": { "type": "string" }, "ownerUserId": { "type": "string" }, "streaming": { "type": "boolean" }, "showToolResults": { "type": "boolean" }, "sendPresentedFiles": { "type": "boolean" }, "maxFiles": { "type": "number" }, "externalTurns": { "type": "string", "enum": ["off", "c2c"] }, "visionProvider": { "type": "string" }, "visionModel": { "type": "string" } }, "required": ["id", "kind", "appId", "ownerUserId", "streaming", "showToolResults", "sendPresentedFiles", "maxFiles", "externalTurns"], "additionalProperties": true }] }, "credentialRef": { "type": "string" }, "permissionPreset": { "type": "string" }, "model": { "type": "object", "properties": { "provider": { "type": "string" }, "model": { "type": "string" }, "reasoningEffort": { "type": "string" } }, "required": ["provider", "model"], "additionalProperties": true }, "weixin": { "type": "object", "properties": { "ownerUserId": { "type": "string" }, "baseUrl": { "type": "string" } }, "required": ["ownerUserId", "baseUrl"], "additionalProperties": true } }, "required": ["id", "enabled", "cwd", "channel", "credentialRef", "permissionPreset"], "additionalProperties": true } }
      },
      sourceLocation: { "file": "packages/dsh-channels/src/plugin/management.ts", "line": 132, "column": 3 }
    },
    "channels/status": {
      service: "channelsController",
      invocation: { kind: "direct" },
      parameters: [],
      result: {
        mode: "strict",
        typeSymbol: "@showin2333/dsh-plugin-channels#channels/status:result",
        create: _showin2333_dsh_plugin_channels_channels_status_result$schema,
        jsonSchema: { "type": "object", "properties": { "bindings": { "type": "array", "items": { "type": "object", "properties": { "id": { "type": "string" }, "phase": { "type": "string" }, "error": { "type": "string" } }, "required": ["id", "phase"], "additionalProperties": true } }, "configError": { "type": "string" } }, "required": ["bindings"], "additionalProperties": true }
      },
      sourceLocation: { "file": "packages/dsh-channels/src/plugin/management.ts", "line": 130, "column": 3 }
    },
    "channels/statusStream": {
      service: "channelsController",
      description: "Push lifecycle transitions instead of making the panel poll.",
      mode: "stream",
      invocation: { kind: "direct" },
      parameters: [],
      cancellation: { parameter: "signal" },
      result: {
        mode: "strict",
        typeSymbol: "@showin2333/dsh-plugin-channels#channels/statusStream:result",
        create: _showin2333_dsh_plugin_channels_channels_statusStream_result$schema,
        jsonSchema: { "type": "object", "properties": { "bindings": { "type": "array", "items": { "type": "object", "properties": { "id": { "type": "string" }, "phase": { "type": "string" }, "error": { "type": "string" } }, "required": ["id", "phase"], "additionalProperties": true } }, "configError": { "type": "string" } }, "required": ["bindings"], "additionalProperties": true }
      },
      sourceLocation: { "file": "packages/dsh-channels/src/plugin/management.ts", "line": 137, "column": 10 }
    },
    "qqBotSetup/cancel": {
      service: "qqBotSetupController",
      invocation: { kind: "direct" },
      parameters: [
        {
          name: "id",
          source: "json",
          codec: {
            mode: "strict",
            typeSymbol: "@showin2333/dsh-plugin-channels#qqBotSetup/cancel:id",
            create: _showin2333_dsh_plugin_channels_qqBotSetup_cancel_parameter_0$schema,
            jsonSchema: { "type": "string" }
          },
          strictCodec: {
            mode: "strict",
            typeSymbol: "@showin2333/dsh-plugin-channels#qqBotSetup/cancel:id",
            create: _showin2333_dsh_plugin_channels_qqBotSetup_cancel_parameter_0_strict$schema,
            jsonSchema: { "type": "string" }
          }
        }
      ],
      result: {
        mode: "strict",
        typeSymbol: "@showin2333/dsh-plugin-channels#qqBotSetup/cancel:result",
        create: _showin2333_dsh_plugin_channels_qqBotSetup_cancel_result$schema,
        jsonSchemaError: "typert tool schema: unsupported void value"
      },
      sourceLocation: { "file": "packages/dsh-channels/src/plugin/qqbot-setup.ts", "line": 67, "column": 3 }
    },
    "qqBotSetup/credentialStatus": {
      service: "qqBotSetupController",
      invocation: { kind: "direct" },
      parameters: [
        {
          name: "reference",
          source: "json",
          codec: {
            mode: "strict",
            typeSymbol: "@showin2333/dsh-plugin-channels#qqBotSetup/credentialStatus:reference",
            create: _showin2333_dsh_plugin_channels_qqBotSetup_credentialStatus_parameter_0$schema,
            jsonSchema: { "type": "string" }
          },
          strictCodec: {
            mode: "strict",
            typeSymbol: "@showin2333/dsh-plugin-channels#qqBotSetup/credentialStatus:reference",
            create: _showin2333_dsh_plugin_channels_qqBotSetup_credentialStatus_parameter_0_strict$schema,
            jsonSchema: { "type": "string" }
          }
        }
      ],
      result: {
        mode: "strict",
        typeSymbol: "@showin2333/dsh-plugin-channels#qqBotSetup/credentialStatus:result",
        create: _showin2333_dsh_plugin_channels_qqBotSetup_credentialStatus_result$schema,
        jsonSchema: { "type": "object", "properties": { "configured": { "type": "boolean" }, "writable": { "type": "boolean" }, "source": { "type": "string" } }, "required": ["configured", "writable"], "additionalProperties": true }
      },
      sourceLocation: { "file": "packages/dsh-channels/src/plugin/qqbot-setup.ts", "line": 71, "column": 9 }
    },
    "qqBotSetup/runtime": {
      service: "qqBotSetupController",
      invocation: { kind: "direct" },
      parameters: [],
      result: {
        mode: "strict",
        typeSymbol: "@showin2333/dsh-plugin-channels#qqBotSetup/runtime:result",
        create: _showin2333_dsh_plugin_channels_qqBotSetup_runtime_result$schema,
        jsonSchema: { "type": "object", "properties": { "version": { "type": "string" }, "startedAt": { "type": "string" } }, "required": ["version", "startedAt"], "additionalProperties": true }
      },
      sourceLocation: { "file": "packages/dsh-channels/src/plugin/qqbot-setup.ts", "line": 69, "column": 3 }
    },
    "qqBotSetup/saveCredential": {
      service: "qqBotSetupController",
      invocation: { kind: "direct" },
      parameters: [
        {
          name: "reference",
          source: "json",
          codec: {
            mode: "strict",
            typeSymbol: "@showin2333/dsh-plugin-channels#qqBotSetup/saveCredential:reference",
            create: _showin2333_dsh_plugin_channels_qqBotSetup_saveCredential_parameter_0$schema,
            jsonSchema: { "type": "string" }
          },
          strictCodec: {
            mode: "strict",
            typeSymbol: "@showin2333/dsh-plugin-channels#qqBotSetup/saveCredential:reference",
            create: _showin2333_dsh_plugin_channels_qqBotSetup_saveCredential_parameter_0_strict$schema,
            jsonSchema: { "type": "string" }
          }
        },
        {
          name: "value",
          source: "json",
          codec: {
            mode: "strict",
            typeSymbol: "@showin2333/dsh-plugin-channels#qqBotSetup/saveCredential:value",
            create: _showin2333_dsh_plugin_channels_qqBotSetup_saveCredential_parameter_1$schema,
            jsonSchema: { "type": "string" }
          },
          strictCodec: {
            mode: "strict",
            typeSymbol: "@showin2333/dsh-plugin-channels#qqBotSetup/saveCredential:value",
            create: _showin2333_dsh_plugin_channels_qqBotSetup_saveCredential_parameter_1_strict$schema,
            jsonSchema: { "type": "string" }
          }
        }
      ],
      result: {
        mode: "strict",
        typeSymbol: "@showin2333/dsh-plugin-channels#qqBotSetup/saveCredential:result",
        create: _showin2333_dsh_plugin_channels_qqBotSetup_saveCredential_result$schema,
        jsonSchemaError: "typert tool schema: unsupported void value"
      },
      sourceLocation: { "file": "packages/dsh-channels/src/plugin/qqbot-setup.ts", "line": 77, "column": 9 }
    },
    "qqBotSetup/start": {
      service: "qqBotSetupController",
      invocation: { kind: "direct" },
      parameters: [
        {
          name: "reference",
          source: "json",
          codec: {
            mode: "strict",
            typeSymbol: "@showin2333/dsh-plugin-channels#qqBotSetup/start:reference",
            create: _showin2333_dsh_plugin_channels_qqBotSetup_start_parameter_0$schema,
            jsonSchema: { "type": "string" }
          },
          strictCodec: {
            mode: "strict",
            typeSymbol: "@showin2333/dsh-plugin-channels#qqBotSetup/start:reference",
            create: _showin2333_dsh_plugin_channels_qqBotSetup_start_parameter_0_strict$schema,
            jsonSchema: { "type": "string" }
          }
        }
      ],
      result: {
        mode: "strict",
        typeSymbol: "@showin2333/dsh-plugin-channels/types#QQSetupState",
        create: _showin2333_dsh_plugin_channels_qqBotSetup_start_result$schema,
        jsonSchema: { "type": "object", "properties": { "id": { "type": "string" }, "phase": { "type": "string", "enum": ["waiting", "saving", "complete", "failed", "cancelled"] }, "url": { "type": "string" }, "qrSvg": { "type": "string" }, "appId": { "type": "string" }, "ownerUserId": { "type": "string" }, "credentialRef": { "type": "string" } }, "required": ["id", "phase"], "additionalProperties": true }
      },
      sourceLocation: { "file": "packages/dsh-channels/src/plugin/qqbot-setup.ts", "line": 63, "column": 3 }
    },
    "qqBotSetup/status": {
      service: "qqBotSetupController",
      invocation: { kind: "direct" },
      parameters: [
        {
          name: "id",
          source: "json",
          codec: {
            mode: "strict",
            typeSymbol: "@showin2333/dsh-plugin-channels#qqBotSetup/status:id",
            create: _showin2333_dsh_plugin_channels_qqBotSetup_status_parameter_0$schema,
            jsonSchema: { "type": "string" }
          },
          strictCodec: {
            mode: "strict",
            typeSymbol: "@showin2333/dsh-plugin-channels#qqBotSetup/status:id",
            create: _showin2333_dsh_plugin_channels_qqBotSetup_status_parameter_0_strict$schema,
            jsonSchema: { "type": "string" }
          }
        }
      ],
      result: {
        mode: "strict",
        typeSymbol: "@showin2333/dsh-plugin-channels/types#QQSetupState",
        create: _showin2333_dsh_plugin_channels_qqBotSetup_status_result$schema,
        jsonSchema: { "type": "object", "properties": { "id": { "type": "string" }, "phase": { "type": "string", "enum": ["waiting", "saving", "complete", "failed", "cancelled"] }, "url": { "type": "string" }, "qrSvg": { "type": "string" }, "appId": { "type": "string" }, "ownerUserId": { "type": "string" }, "credentialRef": { "type": "string" } }, "required": ["id", "phase"], "additionalProperties": true }
      },
      sourceLocation: { "file": "packages/dsh-channels/src/plugin/qqbot-setup.ts", "line": 65, "column": 3 }
    }
  }
}, import_zod.z);

// src/client/Panel.tsx
var import_react3 = require("react");

// src/plugin/workspace-path.ts
var absoluteWorkspacePattern = /^(?:\/|[A-Za-z]:[\\/]|\\\\[^\\/]+[\\/][^\\/]+(?:[\\/]|$))/;

// src/shared/rules.ts
var MAX_BINDINGS = 32;
var IDENTIFIER_RE = /^[A-Za-z0-9_-]{1,64}$/;
var CREDENTIAL_RE = /^[A-Za-z_][A-Za-z0-9_]*$/;
var PHONE_RE = /^\+[1-9]\d{6,14}$/;
var TELEGRAM_ID_RE = /^[1-9]\d{0,15}$/;
var ORIGIN_RE = /^https?:\/\/[^\s]+$/;
var isChannelKind = (kind) => kind === "imessage" || kind === "telegram" || kind === "weixin" || kind === "qqbot";
var requiredFields = {
  imessage: ["projectId", "senderPhoneNumber", "assignedPhoneNumber"],
  telegram: ["botId", "ownerUserId"],
  weixin: ["accountId"],
  qqbot: ["appId", "ownerUserId"]
};
var text = (value) => typeof value === "string" && value.trim().length > 0;
var consumerOf = (channel) => {
  const identity = channel.kind === "imessage" ? channel.projectId : channel.kind === "weixin" ? channel.accountId : channel.kind === "qqbot" ? channel.appId : channel.botId;
  return JSON.stringify([channel.kind, identity]);
};
function bindingIssues(bindings) {
  const issues = [];
  if (bindings.length > MAX_BINDINGS) issues.push({ code: "too-many" });
  const ids = /* @__PURE__ */ new Set();
  const consumers = /* @__PURE__ */ new Set();
  for (const binding of bindings) {
    const id = binding.id;
    if (!IDENTIFIER_RE.test(id)) issues.push({ code: "id-format", bindingId: id });
    else if (ids.has(id)) issues.push({ code: "id-duplicate", bindingId: id });
    ids.add(id);
    if (!absoluteWorkspacePattern.test(binding.cwd)) issues.push({ code: "cwd-absolute", bindingId: id });
    if (!CREDENTIAL_RE.test(binding.credentialRef)) issues.push({ code: "credential-ref", bindingId: id });
    if (!text(binding.permissionPreset)) issues.push({ code: "permission-preset", bindingId: id });
    const channel = binding.channel;
    if (!isChannelKind(channel.kind)) {
      issues.push({ code: "channel-kind", bindingId: id });
      continue;
    }
    if (!text(channel.id) || !IDENTIFIER_RE.test(channel.id)) issues.push({ code: "channel-id", bindingId: id });
    for (const field of requiredFields[channel.kind] ?? []) {
      if (!text(channel[field])) issues.push({ code: "channel-field", bindingId: id, field });
    }
    if (channel.kind === "imessage") {
      for (const field of ["senderPhoneNumber", "assignedPhoneNumber"]) {
        const value = channel[field];
        if (text(value) && !PHONE_RE.test(value)) issues.push({ code: "channel-format", bindingId: id, field });
      }
    }
    if (channel.kind === "telegram") {
      for (const field of ["botId", "ownerUserId"]) {
        const value = channel[field];
        if (text(value) && !TELEGRAM_ID_RE.test(value)) issues.push({ code: "channel-format", bindingId: id, field });
      }
    }
    if (channel.kind === "qqbot") {
      if (!/^[1-9]\d{3,31}$/.test(channel.appId ?? "") || !/^[A-Za-z0-9_-]{8,128}$/.test(channel.ownerUserId ?? "")) issues.push({ code: "channel-format", bindingId: id });
    }
    if (channel.kind === "weixin") {
      if (text(channel.accountId) && channel.accountId.length > 256) issues.push({ code: "channel-format", bindingId: id, field: "accountId" });
      if (!binding.weixin || !text(binding.weixin.ownerUserId)) issues.push({ code: "weixin-owner", bindingId: id });
      else if (!ORIGIN_RE.test(binding.weixin.baseUrl)) issues.push({ code: "weixin-origin", bindingId: id });
    }
    const consumer = consumerOf(channel);
    if (consumers.has(consumer)) issues.push({ code: "account-duplicate", bindingId: id });
    consumers.add(consumer);
  }
  return issues;
}

// src/shared/agents.ts
var MAX_AGENTS = 32;
function resolveAgentGroups(bindings, agents = []) {
  const result = agents.map((agent) => ({ ...agent, bindingIds: [...agent.bindingIds] }));
  const assigned = new Set(result.flatMap((agent) => agent.bindingIds)), ids = new Set(result.map((agent) => agent.id));
  const inferred = /* @__PURE__ */ new Map();
  for (const binding of bindings) {
    if (assigned.has(binding.id)) continue;
    const prefix = /^(.+)-(?:imessage|telegram|weixin|qqbot)(?:-|$)/.exec(binding.id)?.[1] ?? "";
    const key = JSON.stringify([prefix || binding.id, binding.cwd]);
    let group = inferred.get(key);
    if (!group) {
      const stem = `agent-${binding.id.slice(0, 50)}`;
      let id = stem, index = 1;
      while (ids.has(id)) id = `${stem}-${index++}`;
      ids.add(id);
      group = { id, name: prefix ? prefix.replace(/^./, (c) => c.toUpperCase()) : binding.cwd.split(/[/\\]/).filter(Boolean).at(-1) || "Agent", cwd: binding.cwd, bindingIds: [] };
      inferred.set(key, group);
      result.push(group);
    }
    group.bindingIds.push(binding.id);
  }
  return result;
}
function agentGroupIssue(bindings, agents) {
  if (agents.length > MAX_AGENTS) return "agents-limit";
  const ids = /* @__PURE__ */ new Set(), assigned = /* @__PURE__ */ new Set(), known = new Set(bindings.map((binding) => binding.id));
  for (const agent of agents) {
    if (!IDENTIFIER_RE.test(agent.id) || ids.has(agent.id)) return "agents-id";
    ids.add(agent.id);
    if (!agent.name.trim() || agent.name.length > 80) return "agents-name";
    if (!absoluteWorkspacePattern.test(agent.cwd)) return "agents-cwd";
    if (agent.bindingIds.length > MAX_BINDINGS) return "agents-membership";
    for (const id of agent.bindingIds) {
      if (!known.has(id) || assigned.has(id)) return "agents-membership";
      assigned.add(id);
    }
  }
  if (resolveAgentGroups(bindings, agents).length > MAX_AGENTS) return "agents-limit";
  return void 0;
}

// src/shared/phases.ts
var PHASES = [
  "stopped",
  "starting",
  "listening",
  "retrying",
  "failed",
  "stopping",
  "error",
  "disabled",
  "idle"
];
function isPhase(value) {
  return PHASES.includes(value);
}

// src/client/QQBotSetup.tsx
var import_react = require("react");
var import_jsx_runtime = require("react/jsx-runtime");
function QQBotSetup({ ctx, t, disabled, onBound }) {
  const [state, setState] = (0, import_react.useState)(null), [busy, setBusy] = (0, import_react.useState)(false), [error, setError] = (0, import_react.useState)(false);
  const active = (0, import_react.useRef)(), generation = (0, import_react.useRef)(0), bound = (0, import_react.useRef)(onBound);
  bound.current = onBound;
  const api = (0, import_react.useMemo)(() => ctx.remote.qqBotSetup, [ctx]);
  (0, import_react.useEffect)(() => () => {
    generation.current++;
    if (active.current) void api?.cancel(active.current).catch(() => {
    });
  }, [api]);
  (0, import_react.useEffect)(() => {
    if (!api || !state?.id || !["waiting", "saving"].includes(state.phase)) return;
    let live = true, timer;
    const poll = async () => {
      try {
        const result = await api.status(state.id);
        if (!live) return;
        if (!result.ok) throw new Error("Failed");
        const next = result.value;
        setState(next);
        if (next.phase === "complete" && next.appId && next.ownerUserId && next.credentialRef) {
          active.current = void 0;
          bound.current({ appId: next.appId, ownerUserId: next.ownerUserId, credentialRef: next.credentialRef });
          return;
        }
        if (["waiting", "saving"].includes(next.phase)) timer = setTimeout(() => void poll(), 1e3);
      } catch {
        if (live) {
          setError(true);
          setState(null);
        }
      }
    };
    timer = setTimeout(() => void poll(), 1e3);
    return () => {
      live = false;
      clearTimeout(timer);
    };
  }, [api, state?.id, state?.phase]);
  const start = async () => {
    if (!api) return;
    const run = ++generation.current;
    setBusy(true);
    setError(false);
    try {
      const result = await api.start(`QQBOT_${crypto.randomUUID().replaceAll("-", "")}`);
      if (run !== generation.current) {
        if (result.ok) void api.cancel(result.value.id);
        return;
      }
      if (!result.ok) throw new Error("Failed");
      active.current = result.value.id;
      setState(result.value);
    } catch {
      if (run === generation.current) setError(true);
    } finally {
      if (run === generation.current) setBusy(false);
    }
  };
  const cancel = async () => {
    generation.current++;
    if (active.current) await api?.cancel(active.current);
    active.current = void 0;
    setState(null);
    setBusy(false);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { "aria-label": t("qq.setup"), className: "dsh-channel-notice", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: t("qq.hint") }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "dsh-channel-actions", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { disabled: disabled || busy || !api || state?.phase === "saving", onClick: () => void start(), children: state?.phase === "waiting" ? t("qq.refresh") : t("qq.connect") }),
      state?.phase === "waiting" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "dsh-channel-ghost", onClick: () => void cancel(), children: t("action.cancel") }) : null
    ] }),
    disabled && !state ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "dsh-channel-muted", children: t("qq.disabledHint") }) : null,
    busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { role: "status", className: "dsh-channel-muted", children: t("qq.waiting") }) : null,
    state?.phase === "waiting" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
      state.qrSvg ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { width: "240", height: "240", src: state.qrSvg, alt: t("qq.scan") }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "dsh-channel-muted", children: t("qq.waiting") }),
      state.url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: state.url, target: "_blank", rel: "noreferrer", children: t("qq.open") }) }) : null
    ] }) : null,
    state?.phase === "saving" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { role: "status", className: "dsh-channel-muted", children: t("qq.saving") }) : null,
    state?.phase === "complete" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { role: "status", className: "dsh-channel-muted", children: t("qq.complete") }) : null,
    error || state?.phase === "failed" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { role: "alert", className: "dsh-channel-error", children: t("qq.failed") }) : null
  ] });
}

// src/client/QQBotCredentials.tsx
var import_react2 = require("react");
var import_jsx_runtime2 = require("react/jsx-runtime");
var formatStamp = (iso) => {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  const pad = (value) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
};
function QQBotCredentials({ ctx, t, reference, disabled, onSaved }) {
  const api = (0, import_react2.useMemo)(() => ctx.remote.qqBotSetup, [ctx]), [runtime, setRuntime] = (0, import_react2.useState)(""), [status, setStatus] = (0, import_react2.useState)(""), [secret, setSecret] = (0, import_react2.useState)(""), [busy, setBusy] = (0, import_react2.useState)(false), [manual, setManual] = (0, import_react2.useState)(false);
  (0, import_react2.useEffect)(() => {
    let live = true;
    void api?.runtime?.().then((r) => {
      if (live && r.ok) setRuntime(`${r.value.version} \xB7 ${formatStamp(r.value.startedAt)}`);
    });
    return () => {
      live = false;
    };
  }, [api]);
  const check = async () => {
    setBusy(true);
    try {
      const r = await api?.credentialStatus?.(reference);
      setStatus(r?.ok ? `${t(r.value.configured ? "qq.credentialReady" : "qq.credentialMissing")}${r.value.source ? ` \xB7 ${r.value.source}` : ""}` : t("qq.credentialFailed"));
    } catch {
      setStatus(t("qq.credentialFailed"));
    } finally {
      setBusy(false);
    }
  };
  const save = async () => {
    setBusy(true);
    try {
      const ref = `QQBOT_${crypto.randomUUID().replaceAll("-", "")}`, r = await api?.saveCredential?.(ref, secret);
      if (!r?.ok) throw new Error();
      setSecret("");
      setManual(false);
      onSaved(ref);
      setStatus(t("qq.credentialSaved"));
    } catch {
      setStatus(t("qq.credentialFailed"));
    } finally {
      setBusy(false);
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { "aria-label": t("qq.credentials"), className: "dsh-channel-notice", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("p", { className: "dsh-channel-muted", children: [
      t("qq.runtime"),
      " ",
      runtime || "\u2026"
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "dsh-channel-actions", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { disabled: busy || !reference || !api?.credentialStatus, onClick: () => void check(), children: t("qq.checkCredential") }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { disabled: disabled || busy || !api?.saveCredential, onClick: () => setManual((v) => !v), children: t("qq.manual") })
    ] }),
    disabled ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "dsh-channel-muted", children: t("qq.disabledHint") }) : null,
    manual ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: "dsh-channel-field", children: [
        "AppSecret",
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("input", { type: "password", autoComplete: "new-password", value: secret, onChange: (e) => setSecret(e.target.value) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "dsh-channel-muted", children: t("qq.credentialHint") }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "dsh-channel-primary", disabled: busy || !secret.trim() || disabled, onClick: () => void save(), children: t("qq.saveCredential") })
    ] }) : null,
    status ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { role: "status", className: "dsh-channel-muted", children: status }) : null
  ] });
}

// src/client/styles.ts
var border = "var(--dsw-alias-border-l1, color-mix(in srgb, currentColor 14%, transparent))";
var borderStrong = "var(--dsw-alias-border-l2, color-mix(in srgb, currentColor 24%, transparent))";
var brand = "var(--dsw-alias-brand-primary, #3367dc)";
var onBrand = "var(--dsw-alias-brand-on-primary, #fff)";
var danger = "var(--dsw-alias-state-error-primary, #c94545)";
var surface = "var(--dsw-alias-bg-layer-1, transparent)";
var secondary = "var(--dsw-alias-label-secondary, color-mix(in srgb, currentColor 62%, transparent))";
var styles = `
.dsh-channel-panel{color:inherit;font:inherit;max-width:960px;padding:4px 0 32px;--cp-radius:10px;--cp-gap:12px}
.dsh-channel-panel *{box-sizing:border-box}
.dsh-channel-panel h2{font-size:20px;line-height:1.35;margin:0 0 6px;font-weight:600;letter-spacing:-.01em}
.dsh-channel-panel h3{font-size:14px;line-height:1.4;margin:0;font-weight:600}
.dsh-channel-muted{color:${secondary};font-size:12px;line-height:1.6;max-width:72ch;margin:6px 0}
.dsh-channel-subtle{color:${secondary};font-size:11px}

/* ---------- controls ---------- */
.dsh-channel-panel button,.dsh-channel-panel input,.dsh-channel-panel select{font:inherit;color:inherit;border:1px solid ${border};border-radius:8px;background:transparent;padding:7px 12px;min-height:34px}
.dsh-channel-panel button{font-size:13px;cursor:pointer;white-space:nowrap;transition:background .12s ease,border-color .12s ease,color .12s ease}
.dsh-channel-panel button:hover:not(:disabled){background:color-mix(in srgb,currentColor 6%,transparent);border-color:${borderStrong}}
.dsh-channel-panel button:disabled{opacity:.45;cursor:not-allowed}
.dsh-channel-panel button:focus-visible,.dsh-channel-panel input:focus-visible,.dsh-channel-panel select:focus-visible{outline:2px solid ${brand};outline-offset:2px}
.dsh-channel-panel input,.dsh-channel-panel select{font-size:13px;min-height:34px;background:${surface}}
.dsh-channel-panel input:focus,.dsh-channel-panel select:focus{border-color:${brand}}
.dsh-channel-panel input[readonly]{opacity:.7}
.dsh-channel-panel .dsh-channel-primary{background:${brand};color:${onBrand};border-color:${brand};font-weight:500}
.dsh-channel-panel .dsh-channel-primary:hover:not(:disabled){background:color-mix(in srgb,${brand} 88%,#000);border-color:color-mix(in srgb,${brand} 88%,#000)}
.dsh-channel-panel .dsh-channel-danger{color:${danger};border-color:color-mix(in srgb,${danger} 32%,transparent)}
.dsh-channel-panel .dsh-channel-danger:hover:not(:disabled){background:color-mix(in srgb,${danger} 10%,transparent);border-color:${danger}}
.dsh-channel-panel .dsh-channel-ghost{border-color:transparent;color:${secondary};padding-left:9px;padding-right:9px}
.dsh-channel-panel .dsh-channel-ghost:hover:not(:disabled){background:color-mix(in srgb,currentColor 7%,transparent);border-color:transparent;color:inherit}
.dsh-channel-panel .dsh-channel-add{border-style:dashed;color:${secondary};padding:6px 11px;min-height:32px;font-size:12px}
.dsh-channel-panel .dsh-channel-add:hover:not(:disabled){color:inherit;border-style:solid}
/* Native checkboxes must not inherit the text-field box. */
.dsh-channel-panel input[type=checkbox],.dsh-channel-panel input[type=radio]{width:15px;height:15px;min-height:0;padding:0;margin:2px 0 0;flex:none;border:1px solid ${borderStrong};border-radius:4px;background:transparent;accent-color:${brand}}
.dsh-channel-options{display:flex;flex-direction:column;gap:10px;margin:6px 0 10px}
.dsh-channel-option{display:flex;align-items:flex-start;gap:9px;font-size:13px;font-weight:400;color:inherit;line-height:1.5;cursor:pointer;min-width:0}
.dsh-channel-option>span{min-width:0;overflow-wrap:anywhere}
.dsh-channel-inline{display:flex;align-items:center;gap:10px;font-size:13px;font-weight:400;color:inherit;line-height:1.5}
.dsh-channel-inline>span{flex:none}
.dsh-channel-inline input[type=number]{width:92px;flex:none;min-height:32px;padding:4px 8px}
.dsh-channel-stack{display:flex;flex-direction:column;gap:14px;max-width:440px}

/* ---------- layout ---------- */
.dsh-channel-toolbar,.dsh-channel-heading{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin:14px 0}
.dsh-channel-actions{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.dsh-channel-actions>.dsh-channel-muted{margin:0}
.dsh-channel-card{border:1px solid ${border};border-radius:var(--cp-radius);padding:16px;margin:12px 0;background:${surface}}
.dsh-channel-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px 16px}
.dsh-channel-field{display:flex;flex-direction:column;gap:6px;font-size:12px;font-weight:500;color:${secondary};min-width:0}
.dsh-channel-field input,.dsh-channel-field select{width:100%;font-size:13px;font-weight:400;color:inherit}
.dsh-channel-wide{grid-column:1/-1}
.dsh-channel-path{display:flex;gap:8px}
.dsh-channel-path input{flex:1;min-width:0}
.dsh-channel-path-text{font-size:12px;overflow-wrap:anywhere;line-height:1.6}
.dsh-channel-panel summary{cursor:pointer;padding:12px 0;font-size:13px;color:${secondary}}
.dsh-channel-panel summary:hover{color:inherit}
.dsh-channel-panel details .dsh-channel-grid{padding:4px 0 8px}
.dsh-channel-panel details .dsh-channel-options{padding:4px 0 2px}
.dsh-channel-panel fieldset:disabled{opacity:.6}
.dsh-channel-panel fieldset{border:0;padding:0;margin:0;min-width:0}
.dsh-channel-footer{margin-top:16px;padding-top:12px;border-top:1px solid ${border};display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
.dsh-channel-footer>.dsh-channel-muted{margin:0}

/* ---------- agent rail ---------- */
.dsh-agent-layout{display:grid;grid-template-columns:200px minmax(0,1fr);gap:24px;margin-top:18px;align-items:start}
.dsh-agent-detail{min-width:0}
.dsh-agent-tabs{display:flex;flex-direction:column;align-items:stretch;align-self:start;gap:4px;margin:0;padding-right:20px;border-right:1px solid ${border}}
.dsh-agent-tabs button{display:flex;width:100%;min-width:0;justify-content:space-between;align-items:center;gap:12px;text-align:left;border-color:transparent;background:transparent;padding:9px 10px}
.dsh-agent-tabs button:hover:not(:disabled){background:color-mix(in srgb,currentColor 6%,transparent)}
.dsh-agent-tabs button[aria-pressed=true]{background:color-mix(in srgb,${brand} 10%,transparent);border-color:color-mix(in srgb,${brand} 26%,transparent)}
.dsh-agent-tabs strong{min-width:0;font-weight:500;overflow-wrap:anywhere}
.dsh-agent-tabs span{flex-shrink:0;font-size:11px;color:${secondary}}
.dsh-agent-header{padding:14px 16px;border:1px solid ${border};border-radius:var(--cp-radius);background:color-mix(in srgb,currentColor 2.5%,transparent)}
.dsh-agent-header .dsh-channel-heading{margin:0 0 8px}
.dsh-agent-header .dsh-channel-muted{margin:4px 0 0}

/* ---------- channel tabs ---------- */
.dsh-channel-tabs{display:flex;gap:6px;flex-wrap:wrap;margin:14px 0}
.dsh-channel-tabs button{border-color:transparent;color:${secondary};padding:6px 12px;border-radius:999px;min-height:30px;font-size:12px}
.dsh-channel-tabs button:hover:not(:disabled){background:color-mix(in srgb,currentColor 6%,transparent);border-color:transparent;color:inherit}
.dsh-channel-tabs button[aria-pressed=true]{background:color-mix(in srgb,${brand} 10%,transparent);border-color:color-mix(in srgb,${brand} 28%,transparent);color:inherit;font-weight:500}

/* ---------- status ---------- */
.dsh-channel-badge{display:inline-flex;align-items:center;gap:6px;font-size:11px;font-weight:500;padding:3px 9px;border-radius:999px;border:1px solid ${border};background:transparent;color:${secondary};white-space:nowrap;vertical-align:middle}
.dsh-channel-badge::before{content:"";width:6px;height:6px;border-radius:50%;background:currentColor;opacity:.4;flex:none}
.dsh-channel-status.is-ok::before{background:#22a06b;opacity:1}
.dsh-channel-status.is-warn::before{background:#d29922;opacity:1}
.dsh-channel-status.is-error::before{background:${danger};opacity:1}
.dsh-channel-status.is-idle::before{background:currentColor;opacity:.35}

/* ---------- feedback ---------- */
.dsh-channel-notice{padding:10px 12px;border-radius:8px;border:1px solid ${border};background:color-mix(in srgb,currentColor 3%,transparent);font-size:13px;line-height:1.6;white-space:pre-wrap;overflow-wrap:anywhere}
.dsh-channel-notice p{margin:6px 0}
.dsh-channel-notice.dsh-channel-error{border-color:color-mix(in srgb,${danger} 32%,transparent);background:color-mix(in srgb,${danger} 8%,transparent);color:${danger}}

/* ---------- dialog ---------- */
.dsh-channel-modal{position:fixed;inset:0;z-index:1000;background:color-mix(in srgb,#000 45%,transparent);display:flex;align-items:center;justify-content:center;padding:16px}
.dsh-channel-modal>div{background:${surface};border:1px solid ${border};border-radius:12px;box-shadow:0 16px 48px rgb(0 0 0 / 28%);padding:20px;max-width:560px;width:100%;max-height:88vh;overflow:auto}
.dsh-channel-modal ul{padding-left:20px;overflow-wrap:anywhere}
.dsh-channel-modal .dsh-channel-actions{justify-content:flex-end;margin-top:14px}

@media(max-width:600px){.dsh-agent-layout{grid-template-columns:1fr;gap:12px}.dsh-agent-tabs{flex-direction:row;flex-wrap:wrap;border-right:0;border-bottom:1px solid ${border};padding:0 0 10px}.dsh-agent-tabs button{width:auto;min-width:130px}.dsh-channel-grid{grid-template-columns:1fr}.dsh-channel-card{padding:13px}.dsh-channel-path{flex-wrap:wrap}}
`;

// src/client/locale.ts
var NS = "dsh-channels";
var zh = {
  "punct.fieldOpen": "\uFF08",
  "punct.fieldClose": "\uFF09",
  "punct.colon": "\uFF1A",
  "punct.question": "\uFF1F",
  "field.cwdPlaceholder": "\u7EDD\u5BF9\u8DEF\u5F84\uFF0C\u4F8B\u5982 D:\\projects\\my-app",
  "channels.saved": "\u5DF2\u4FDD\u5B58",
  "channels.drafts": "\u4E2A\u8349\u7A3F",
  "field.qqVisionProvider": "\u89C6\u89C9 Provider\uFF08\u53EF\u9009\uFF09",
  "field.qqVisionModel": "\u89C6\u89C9\u6A21\u578B\uFF08\u53EF\u9009\uFF0C\u987B\u652F\u6301\u56FE\u7247\uFF09",
  "kind.qqbot": "QQ Bot",
  "field.qqAppId": "QQ Bot AppID",
  "field.qqOwner": "\u6240\u6709\u8005 OpenID\uFF08\u626B\u7801\u81EA\u52A8\u586B\u5199\uFF09",
  "qq.setup": "\u8FDE\u63A5 QQ Bot",
  "qq.hint": "\u4EC5\u652F\u6301\u6240\u6709\u8005\u79C1\u804A\u3002\u624B\u673A QQ \u626B\u7801\u7ED1\u5B9A\uFF1B\u5BC6\u94A5\u4FDD\u5B58\u5728\u5BBF\u4E3B\u51ED\u636E\u5E93\u3002\u4FDD\u5B58\u6E20\u9053\u914D\u7F6E\u540E\u542F\u52A8\u3002\u4E5F\u53EF\u5728\u8BE6\u7EC6\u8BBE\u7F6E\u586B\u5199\u5DF2\u6709\u51ED\u636E\u5F15\u7528\u3002",
  "qq.connect": "\u626B\u7801\u8FDE\u63A5 QQ Bot",
  "qq.refresh": "\u5237\u65B0\u4E8C\u7EF4\u7801",
  "qq.scan": "\u4F7F\u7528\u624B\u673A QQ \u626B\u7801",
  "qq.waiting": "\u6B63\u5728\u83B7\u53D6\u4E8C\u7EF4\u7801\u2026",
  "qq.open": "\u6253\u5F00\u5B98\u65B9\u7ED1\u5B9A\u9875",
  "qq.saving": "\u6B63\u5728\u4FDD\u5B58\u51ED\u636E\u2026",
  "qq.complete": "\u7ED1\u5B9A\u6210\u529F\u3002\u8BF7\u4FDD\u5B58\u5E76\u542F\u52A8\u6E20\u9053\u3002",
  "qq.failed": "\u7ED1\u5B9A\u672A\u5B8C\u6210\uFF0C\u8BF7\u91CD\u8BD5\u3002",
  "qq.credentials": "QQ \u51ED\u636E\u7BA1\u7406",
  "qq.runtime": "\u5F53\u524D\u63A5\u5165\u7248\u672C\uFF1A",
  "qq.checkCredential": "\u68C0\u67E5\u51ED\u636E\u72B6\u6001",
  "qq.manual": "\u624B\u52A8\u914D\u7F6E AppSecret",
  "qq.credentialReady": "\u51ED\u636E\u5DF2\u914D\u7F6E",
  "qq.credentialMissing": "\u51ED\u636E\u672A\u914D\u7F6E",
  "qq.credentialFailed": "\u51ED\u636E\u64CD\u4F5C\u672A\u5B8C\u6210\uFF0C\u8BF7\u68C0\u67E5\u540E\u91CD\u8BD5\u3002",
  "qq.credentialSaved": "\u51ED\u636E\u5DF2\u5B58\u5165\u5BBF\u4E3B\uFF1B\u8BF7\u4FDD\u5B58\u6E20\u9053\u914D\u7F6E\u3002",
  "qq.credentialHint": "\u4FDD\u5B58\u4E3A\u65B0\u7684\u51ED\u636E\u5F15\u7528\uFF0C\u4FDD\u7559\u539F\u51ED\u636E\u3002\u5BC6\u94A5\u4E0D\u5199\u5165\u6E20\u9053\u914D\u7F6E\uFF0C\u4E5F\u4E0D\u4F1A\u56DE\u663E\u3002",
  "qq.saveCredential": "\u4FDD\u5B58\u65B0\u51ED\u636E",
  "qq.options": "QQ Bot \u8BBE\u7F6E",
  "qq.option.streaming": "\u6D41\u5F0F\u8F93\u51FA",
  "qq.option.externalTurns": "\u628A\u684C\u9762\u7EED\u804A\u56DE\u590D\u63A8\u9001\u5230\u79C1\u804A",
  "qq.option.showToolResults": "\u663E\u793A\u5DE5\u5177\u6210\u529F\u7ED3\u679C\uFF08\u9519\u8BEF\u59CB\u7EC8\u663E\u793A\uFF09",
  "qq.option.sendPresentedFiles": "\u81EA\u52A8\u4EA4\u4ED8\u58F0\u660E\u7684\u6587\u4EF6\uFF08\u4ECD\u9700\u9010\u4EFD\u5BA1\u6279\uFF09",
  "qq.maxFiles": "\u6BCF\u8F6E\u6700\u591A\u4EA4\u4ED8\u6587\u4EF6\u6570",
  "qq.deliveryHint": "\u4EC5\u4EA4\u4ED8\u5BBF\u4E3B present \u58F0\u660E\u7684\u5DE5\u4F5C\u533A\u6587\u4EF6\uFF1B\u6CBF\u7528\u6587\u4EF6\u53D1\u9001\u5BA1\u6279\u548C\u5927\u5C0F\u9650\u5236\u3002",
  "qq.disabledHint": "\u8FD0\u884C\u4E2D\u7684\u6E20\u9053\u6216\u53EA\u8BFB\u914D\u7F6E\u4E0B\u4E0D\u53EF\u64CD\u4F5C\uFF1B\u8BF7\u5148\u505C\u6B62\u6E20\u9053\uFF0C\u5E76\u7B49\u5F85\u5BBF\u4E3B\u914D\u7F6E\u5C31\u7EEA\u3002",
  "action.addAgent": "\uFF0B \u65B0\u589E Agent",
  "action.createAgent": "\u521B\u5EFA Agent",
  "action.removeAgent": "\u79FB\u9664 Agent",
  "action.removeChannel": "\u79FB\u9664\u6E20\u9053",
  "action.cancel": "\u53D6\u6D88",
  "action.confirmRemove": "\u786E\u8BA4\u79FB\u9664\u914D\u7F6E",
  "agent.create": "\u65B0\u589E Agent",
  "agent.name": "Agent \u540D\u79F0",
  "agent.cwd": "\u9ED8\u8BA4\u9879\u76EE\u76EE\u5F55",
  "agent.cwdHint": "\u4EC5\u4F9B\u65B0\u589E\u6E20\u9053\u9884\u586B\uFF1B\u5DF2\u6709\u6E20\u9053\u4FDD\u7559\u5404\u81EA\u76EE\u5F55\u3002",
  "agent.hint": "Agent \u662F\u6B64\u63D2\u4EF6\u7684\u914D\u7F6E\u5206\u7EC4\u3002\u53EF\u4EE5\u5148\u4FDD\u5B58\u7A7A\u5206\u7EC4\uFF0C\u518D\u6DFB\u52A0\u6E20\u9053\uFF1B\u65B0\u6E20\u9053\u9ED8\u8BA4\u4F7F\u7528\u6B64\u76EE\u5F55\u3002",
  "agent.empty": "\u5148\u65B0\u589E Agent\uFF0C\u518D\u4E3A\u5B83\u6DFB\u52A0\u6E20\u9053\u3002",
  "notice.agentSaved": "Agent \u5DF2\u4FDD\u5B58\uFF0C\u53EF\u4EE5\u6DFB\u52A0\u6E20\u9053\u3002",
  "notice.removed": "\u914D\u7F6E\u5DF2\u79FB\u9664\uFF1B\u5BBF\u4E3B\u5C06\u505C\u6B62\u76F8\u5E94\u6E20\u9053\u3002\u4F1A\u8BDD\u5386\u53F2\u3001\u51ED\u636E\u4E0E\u9879\u76EE\u6587\u4EF6\u4FDD\u7559\u3002",
  "error.agentStale": "Agent \u6216\u6E20\u9053\u914D\u7F6E\u5DF2\u53D8\u5316\u3002\u8BF7\u6838\u5BF9\u5F53\u524D\u914D\u7F6E\u540E\u91CD\u65B0\u64CD\u4F5C\u3002",
  "dialog.remove": "\u79FB\u9664\u914D\u7F6E",
  "remove.title": "\u79FB\u9664\u914D\u7F6E\uFF1A",
  "remove.body": "\u786E\u8BA4\u540E\u5C06\u505C\u6B62\u4E0B\u5217\u5DF2\u542F\u7528\u6E20\u9053\uFF0C\u5E76\u79FB\u9664\u6240\u9009\u914D\u7F6E\u3002\u4F1A\u8BDD\u5386\u53F2\u3001\u5BBF\u4E3B\u51ED\u636E\u548C\u9879\u76EE\u6587\u4EF6\u4FDD\u7559\u3002\u4E0D\u4F1A\u5220\u9664 DSH \u9879\u76EE\u6216\u5176\u4ED6 Agent\u3002",
  "remove.channels": "\u6D89\u53CA\u7684\u5DF2\u4FDD\u5B58\u6E20\u9053\uFF1A",
  "remove.enabled": "\u5C06\u505C\u6B62\u5E76\u79FB\u9664\u914D\u7F6E",
  "remove.disabled": "\u5DF2\u505C\u7528\uFF0C\u5C06\u79FB\u9664\u914D\u7F6E",
  "remove.none": "\u65E0\u5DF2\u4FDD\u5B58\u6E20\u9053\uFF1B\u6CA1\u6709\u8FDE\u63A5\u9700\u8981\u505C\u6B62\u3002",
  "remove.drafts": "\u6B64\u64CD\u4F5C\u4E5F\u4F1A\u4E22\u5F03\u6240\u9009\u8303\u56F4\u5185\u7684\u672A\u4FDD\u5B58\u6E20\u9053\u8349\u7A3F\u3002",
  "issue.agents-limit": "\u6700\u591A\u914D\u7F6E 32 \u4E2A Agent \u5206\u7EC4\u3002",
  "issue.agents-id": "Agent \u6807\u8BC6\u987B\u6709\u6548\u4E14\u552F\u4E00\u3002",
  "issue.agents-name": "\u8BF7\u586B\u5199 1\u201380 \u4E2A\u5B57\u7B26\u7684 Agent \u540D\u79F0\u3002",
  "issue.agents-cwd": "\u8BF7\u9009\u62E9 Agent \u7684\u7EDD\u5BF9\u9ED8\u8BA4\u9879\u76EE\u8DEF\u5F84\u3002",
  "issue.agents-membership": "\u6BCF\u4E2A\u6E20\u9053\u53EA\u80FD\u5C5E\u4E8E\u4E00\u4E2A Agent\uFF0C\u4E14\u987B\u5F15\u7528\u5DF2\u6709\u6E20\u9053\u3002",
  "nav.title": "\u6D88\u606F\u6E20\u9053",
  "summary": "\u7BA1\u7406 iMessage\u3001Telegram\u3001\u5FAE\u4FE1\u548C QQ Bot\uFF0C\u590D\u7528\u5BBF\u4E3B\u6A21\u578B\u4E0E\u6743\u9650\uFF1B\u65B0\u589E\u6E20\u9053\u9ED8\u8BA4\u505C\u7528\u3002",
  "heading": "\u6D88\u606F\u6E20\u9053",
  "intro": "\u5148\u9009\u62E9 Agent\uFF0C\u518D\u914D\u7F6E\u5B83\u7684\u6D88\u606F\u6E20\u9053\u3002\u8FD0\u884C\u4E2D\u4E5F\u53EF\u7F16\u8F91\u8349\u7A3F\uFF1B\u4FDD\u5B58\u53EA\u5F71\u54CD\u5F53\u524D\u6E20\u9053\u3002",
  "agentGroups": "Agent \u5206\u7EC4",
  "agentChannels": "Agent \u6240\u5C5E\u6E20\u9053",
  "agent.new": "\u65B0 Agent",
  "project.none": "\u5C1A\u672A\u9009\u62E9\u9879\u76EE\u76EE\u5F55",
  "channelsUnit": "\u4E2A\u6E20\u9053",
  "project.owned": "DSH \u9879\u76EE\uFF1A",
  "project.pending": "DSH \u9879\u76EE\u5F52\u5C5E\u5F85\u5BBF\u4E3B\u786E\u8BA4\u3002",
  "model.inheritHint": "\u6A21\u578B\u9ED8\u8BA4\u7EE7\u627F DSH \u8BBE\u7F6E\uFF1B\u6BCF\u6761\u6E20\u9053\u53EF\u4EE5\u5355\u72EC\u8986\u76D6\u3002",
  "unit.channels": "\u4E2A\u6E20\u9053",
  "syncing": "\u6B63\u5728\u540C\u6B65\u5BBF\u4E3B\u914D\u7F6E\u2026",
  "reading": "\u6B63\u5728\u8BFB\u53D6\u5BBF\u4E3B\u914D\u7F6E\uFF1B\u6682\u65F6\u4E0D\u80FD\u4FDD\u5B58\u3002",
  "noBinding.title": "\u5C1A\u672A\u914D\u7F6E\u6E20\u9053",
  "noBinding.body": "\u9009\u62E9\u4E0A\u65B9\u6E20\u9053\u7C7B\u578B\u5F00\u59CB\u914D\u7F6E\u3002\u4FDD\u5B58\u914D\u7F6E\u540E\uFF0C\u518D\u663E\u5F0F\u542F\u52A8\u8FDE\u63A5\u3002",
  "action.start": "\u542F\u52A8",
  "action.stop": "\u505C\u6B62",
  "action.save": "\u4FDD\u5B58\u914D\u7F6E",
  "action.saving": "\u4FDD\u5B58\u4E2D\u2026",
  "action.discard": "\u53D6\u6D88\u7F16\u8F91",
  "action.choose": "\u9009\u62E9\u76EE\u5F55\u2026",
  "action.continue": "\u7EE7\u7EED\u7F16\u8F91",
  "action.apply": "\u786E\u8BA4\u5E94\u7528\u5E76\u91CD\u65B0\u8FDE\u63A5\u6B64\u6E20\u9053",
  "notice.restored": "\u5DF2\u6062\u590D\u6B64\u6E20\u9053\u7684\u5BBF\u4E3B\u5F53\u524D\u914D\u7F6E\u3002",
  "notice.dirty": "\u6B64\u6E20\u9053\u6709\u672A\u4FDD\u5B58\u66F4\u6539\uFF1B\u5207\u6362 Agent \u6216\u6E20\u9053\u4F1A\u4FDD\u7559\u8349\u7A3F\u3002",
  "notice.clean": "\u6B64\u6E20\u9053\u4E0E\u5BBF\u4E3B\u5DF2\u4FDD\u5B58\u914D\u7F6E\u4E00\u81F4\u3002",
  "notice.running": "\u8FDE\u63A5\u4FDD\u6301\u8FD0\u884C\uFF1B\u7F16\u8F91\u8349\u7A3F\u4E0D\u4F1A\u4E2D\u65AD\u6D88\u606F\u3002",
  "notice.stopped": "\u65B0\u589E\u6216\u5DF2\u505C\u7528\u6E20\u9053\uFF1B\u4FDD\u5B58\u540E\u4ECD\u9700\u663E\u5F0F\u542F\u52A8\u3002",
  "notice.identity": "\u6E20\u9053\u6807\u8BC6\u548C\u5DF2\u6709\u6570\u636E\u4FDD\u6301\u4E0D\u53D8\u3002",
  "notice.conflict": "\u6B64\u6E20\u9053\u7684\u5BBF\u4E3B\u914D\u7F6E\u5DF2\u53D8\u5316\uFF0C\u5F53\u524D\u8349\u7A3F\u5C1A\u672A\u8986\u76D6\u5B83\u3002\u53D6\u6D88\u7F16\u8F91\u540E\u53EF\u8F7D\u5165\u6700\u65B0\u503C\u3002",
  "notice.saved": "\u914D\u7F6E\u5DF2\u4FDD\u5B58\uFF1B\u5B9E\u9645\u8FDE\u63A5\u72B6\u6001\u4EE5\u4E0B\u65B9\u5BBF\u4E3B\u72B6\u6001\u4E3A\u51C6\u3002",
  "notice.newDraft": "\u65B0\u6E20\u9053\u5C1A\u672A\u4FDD\u5B58\uFF0C\u4E5F\u672A\u8FDE\u63A5\u3002",
  "notice.draftUpdated": "\u8349\u7A3F\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u91CD\u65B0\u4FDD\u5B58\u5E76\u786E\u8BA4\u3002",
  "notice.unsaved": " \xB7 \u672A\u4FDD\u5B58",
  "model.label": "\u5BBF\u4E3B\u6A21\u578B",
  "model.inherit": "\u7EE7\u627F DSH \u9ED8\u8BA4",
  "model.current": "\u5F53\u524D\u8986\u76D6",
  "model.unknown": "\uFF08\u76EE\u5F55\u672A\u786E\u8BA4\uFF09",
  "model.reasoning": "\u63A8\u7406\u5F3A\u5EA6",
  "model.default": "\u6A21\u578B\u9ED8\u8BA4",
  "model.note": "\u9009\u62E9\u5177\u4F53\u6A21\u578B\u4EC5\u8986\u76D6\u6B64\u6E20\u9053\uFF1B\u201C\u7EE7\u627F DSH \u9ED8\u8BA4\u201D\u4F1A\u79FB\u9664\u6B64\u6E20\u9053\u8986\u76D6\u3002Agent \u5185\u5176\u4ED6\u6E20\u9053\u4E0D\u53D8\u3002\u5DF2\u6709\u4F1A\u8BDD\u4FDD\u7559\u539F\u4F1A\u8BDD\u7684\u6A21\u578B\u4E0E\u6743\u9650\u3002",
  "details.label": "\u9879\u76EE\u76EE\u5F55\u3001\u8FDE\u63A5\u4E0E\u8EAB\u4EFD\u8BBE\u7F6E",
  "field.bindingId": "\u6E20\u9053\u6807\u8BC6",
  "field.credential": "\u51ED\u636E\u5F15\u7528\uFF08\u5BBF\u4E3B\u5DF2\u914D\u7F6E\uFF09",
  "field.cwd": "\u9879\u76EE\u76EE\u5F55",
  "field.cwdHint": "\u4FEE\u6539\u76EE\u5F55\u53EA\u5F71\u54CD\u5F53\u524D\u6E20\u9053\u7684\u9879\u76EE\u4E0E\u4F1A\u8BDD\u5206\u533A\uFF1BAgent \u5206\u7EC4\u53CA\u5176\u4ED6\u6E20\u9053\u4E0D\u53D8\u3002",
  "field.permission": "\u5BBF\u4E3B\u6743\u9650\u9884\u8BBE",
  "permission.choose": "\u9009\u62E9\u5BBF\u4E3B\u6743\u9650\u9884\u8BBE",
  "permission.unknown": "\uFF08\u5BBF\u4E3B\u76EE\u5F55\u4E2D\u672A\u5217\u51FA\uFF09",
  "field.weixinOwner": "\u5FAE\u4FE1\u5141\u8BB8\u7684\u7528\u6237 ID",
  "field.weixinBase": "\u5FAE\u4FE1 API \u5730\u5740",
  "confirm.title": "\u5E94\u7528\u66F4\u6539\u5230",
  "confirm.body": "\u6B64\u6E20\u9053\u5C06\u91CD\u65B0\u8FDE\u63A5\uFF0C\u5E76\u4F7F\u7528\u65B0\u7684\u6E20\u9053\u4F1A\u8BDD\uFF1B\u539F\u4F1A\u8BDD\u5386\u53F2\u4FDD\u7559\u3002\u5176\u4ED6\u6E20\u9053\u7EE7\u7EED\u8FD0\u884C\u3002",
  "dialog.apply": "\u5E94\u7528\u6E20\u9053\u66F4\u6539",
  "error.models": "\u5BBF\u4E3B\u6A21\u578B\u76EE\u5F55\u8BFB\u53D6\u5931\u8D25\u3002",
  "error.modelsUnavailable": "\u5BBF\u4E3B\u6A21\u578B\u76EE\u5F55\u6682\u4E0D\u53EF\u7528\uFF1B\u53EF\u4EE5\u4FDD\u7559\u73B0\u6709\u9009\u62E9\u3002",
  "error.statusUnavailable": "\u8FD0\u884C\u72B6\u6001\u63A5\u53E3\u5C1A\u4E0D\u53EF\u7528\u3002",
  "error.statusFailed": "\u8FD0\u884C\u72B6\u6001\u6682\u4E0D\u53EF\u7528\u3002",
  "error.notWritable": "\u5BBF\u4E3B\u914D\u7F6E\u5C1A\u672A\u5C31\u7EEA\u6216\u4E0D\u53EF\u5199\uFF1B\u8349\u7A3F\u5DF2\u4FDD\u7559\u3002",
  "error.stale": "\u6B64\u6E20\u9053\u5DF2\u88AB\u5176\u4ED6\u8BBE\u7F6E\u4FEE\u6539\uFF1B\u8349\u7A3F\u5DF2\u4FDD\u7559\u3002\u8BF7\u53D6\u6D88\u7F16\u8F91\u4EE5\u8F7D\u5165\u5F53\u524D\u914D\u7F6E\u3002",
  "error.rejected": "\u5BBF\u4E3B\u672A\u63A5\u53D7\u4FDD\u5B58\uFF0C\u8349\u7A3F\u5DF2\u4FDD\u7559\u3002\u53EF\u80FD\u5B58\u5728\u914D\u7F6E\u51B2\u7A81\u6216\u6821\u9A8C\u9519\u8BEF\uFF1B\u8BF7\u53D6\u6D88\u7F16\u8F91\u4EE5\u91CD\u65B0\u8F7D\u5165\uFF0C\u6216\u4FEE\u6B63\u540E\u91CD\u8BD5\u3002",
  "error.mismatch": "\u4FDD\u5B58\u5DF2\u63D0\u4EA4\uFF0C\u4F46\u5BBF\u4E3B\u786E\u8BA4\u503C\u4E0E\u8349\u7A3F\u4E0D\u4E00\u81F4\uFF1B\u8349\u7A3F\u5DF2\u4FDD\u7559\uFF0C\u8BF7\u91CD\u65B0\u8BFB\u53D6\u540E\u6838\u5BF9\u3002",
  "error.saveFailed": "\u4FDD\u5B58\u672A\u786E\u8BA4\uFF0C\u8349\u7A3F\u5DF2\u4FDD\u7559\u3002\u8BF7\u91CD\u65B0\u8BFB\u53D6\u5BBF\u4E3B\u914D\u7F6E\u540E\u518D\u51B3\u5B9A\u662F\u5426\u91CD\u8BD5\u3002",
  "error.pickFailed": "\u76EE\u5F55\u9009\u62E9\u672A\u5B8C\u6210\uFF1B\u5F53\u524D\u8DEF\u5F84\u672A\u66F4\u6539\u3002",
  "phase.stopped": "\u5DF2\u505C\u7528 \xB7 \u672A\u8FDE\u63A5",
  "phase.starting": "\u6B63\u5728\u8FDE\u63A5",
  "phase.listening": "\u5DF2\u8FDE\u63A5",
  "phase.retrying": "\u8FDE\u63A5\u4E2D\u65AD \xB7 \u91CD\u8FDE\u4E2D",
  "phase.failed": "\u8FDE\u63A5\u5931\u8D25",
  "phase.stopping": "\u6B63\u5728\u505C\u6B62",
  "phase.error": "\u8FDE\u63A5\u5931\u8D25",
  "phase.disabled": "\u5DF2\u505C\u7528 \xB7 \u672A\u8FDE\u63A5",
  "phase.idle": "\u672A\u8FDE\u63A5",
  "phase.unknown": "\u72B6\u6001\u5F85\u786E\u8BA4 \xB7 \u672A\u786E\u8BA4\u8FDE\u63A5",
  "phase.pending": "\u7B49\u5F85\u5BBF\u4E3B\u72B6\u6001 \xB7 \u672A\u786E\u8BA4\u8FDE\u63A5",
  "kind.imessage": "iMessage",
  "kind.telegram": "Telegram",
  "kind.weixin": "\u5FAE\u4FE1",
  "issue.too-many": "\u6700\u591A\u914D\u7F6E 32 \u4E2A\u6E20\u9053\u3002",
  "issue.id-format": "\u6E20\u9053\u6807\u8BC6\u987B\u4E3A 1\u201364 \u4E2A\u5B57\u6BCD\u3001\u6570\u5B57\u3001\u4E0B\u5212\u7EBF\u6216\u77ED\u6A2A\u7EBF\u3002",
  "issue.id-duplicate": "\u6E20\u9053\u6807\u8BC6\u5FC5\u987B\u552F\u4E00\u3002",
  "issue.channel-id": "\u6E20\u9053\u8EAB\u4EFD\u6807\u8BC6\u65E0\u6548\u3002",
  "issue.channel-kind": "\u914D\u7F6E\u542B\u4E0D\u652F\u6301\u7684\u6E20\u9053\u7C7B\u578B\uFF1B\u5F53\u524D\u4EC5\u652F\u6301 iMessage\u3001Telegram\u3001\u5FAE\u4FE1\u548C QQ Bot\u3002",
  "config.unsupported": "\u8BF7\u5148\u6838\u5BF9\u5BBF\u4E3B\u914D\u7F6E\u3002\u6B64\u9875\u9762\u4E0D\u4F1A\u81EA\u52A8\u5220\u9664\u7ED1\u5B9A\u3001Agent \u5206\u7EC4\u3001\u51ED\u636E\u6216\u4F1A\u8BDD\u3002",
  "issue.cwd-absolute": "\u8BF7\u9009\u62E9\u7EDD\u5BF9\u9879\u76EE\u8DEF\u5F84\u3002",
  "issue.credential-ref": "\u8BF7\u586B\u5199\u5BBF\u4E3B\u5DF2\u914D\u7F6E\u7684\u51ED\u636E\u5F15\u7528\u540D\u79F0\u3002",
  "issue.permission-preset": "\u8BF7\u6307\u5B9A\u5BBF\u4E3B\u5DF2\u6709\u7684\u6743\u9650\u9884\u8BBE\u3002",
  "issue.channel-field": "\u8BF7\u586B\u5199\u5FC5\u586B\u5B57\u6BB5\u3002",
  "issue.channel-format": "\u5B57\u6BB5\u683C\u5F0F\u65E0\u6548\u3002",
  "issue.weixin-owner": "\u8BF7\u586B\u5199\u5FAE\u4FE1\u7528\u6237 ID\u3002",
  "issue.weixin-origin": "\u8BF7\u586B\u5199\u6709\u6548\u7684 API \u5730\u5740\u3002",
  "issue.account-duplicate": "\u540C\u4E00\u8D26\u53F7\u6216\u9879\u76EE\u53EA\u80FD\u6709\u4E00\u4E2A\u6D88\u8D39\u8005\u3002",
  "field.projectId": "\u9879\u76EE ID",
  "field.senderPhoneNumber": "\u5141\u8BB8\u7684\u53D1\u9001\u53F7\u7801\uFF08\u56FD\u9645\u683C\u5F0F\uFF09",
  "field.assignedPhoneNumber": "\u5206\u914D\u53F7\u7801\uFF08\u56FD\u9645\u683C\u5F0F\uFF09",
  "field.botId": "Bot ID",
  "field.ownerUserId": "\u5141\u8BB8\u7684\u7528\u6237 ID",
  "field.accountId": "\u8D26\u53F7 ID",
  "status.config-invalid": "\u914D\u7F6E\u65E0\u6548\uFF0C\u5F53\u524D\u8FDE\u63A5\u4FDD\u7559\uFF1B\u8BF7\u4FEE\u6B63\u914D\u7F6E\u540E\u91CD\u65B0\u4FDD\u5B58\u3002",
  "status.telegram-verify": "Telegram \u673A\u5668\u4EBA\u8EAB\u4EFD\u9A8C\u8BC1\u8BF7\u6C42\u5931\u8D25\uFF0C\u6B63\u5728\u91CD\u8BD5\u3002",
  "status.telegram-poll": "Telegram \u62C9\u53D6\u6D88\u606F\u5931\u8D25\uFF0C\u6B63\u5728\u91CD\u8BD5\u3002",
  "status.telegram-admission": "Telegram \u6536\u5230\u4E86\u6D88\u606F\uFF0C\u4F46 DSH \u5904\u7406\u5931\u8D25\uFF0C\u6B63\u5728\u91CD\u8BD5\u3002",
  "status.telegram-checkpoint": "Telegram \u7684\u6536\u53D6\u8FDB\u5EA6\u672A\u80FD\u4FDD\u5B58\uFF0C\u6B63\u5728\u91CD\u8BD5\u3002",
  "status.activation-failed": "\u6E20\u9053\u672A\u80FD\u8FDE\u63A5\uFF1B\u8BF7\u67E5\u770B\u65E5\u5FD7\u5E76\u6838\u5BF9\u8EAB\u4EFD\u3001\u76EE\u5F55\u3001\u6A21\u578B\u548C\u51ED\u636E\u8BBE\u7F6E\u3002",
  "status.workspace-missing": "\u9879\u76EE\u76EE\u5F55\u4E0D\u5B58\u5728\u6216\u4E0D\u53EF\u8BBF\u95EE\u3002",
  "status.preset-missing": "\u5BBF\u4E3B\u6743\u9650\u9884\u8BBE\u4E0D\u5B58\u5728\u3002",
  "status.model-missing": "\u5BBF\u4E3B\u673A\u578B\u76EE\u5F55\u4E2D\u6CA1\u6709\u6240\u9009\u6A21\u578B\u6216\u63A8\u7406\u5F3A\u5EA6\u3002",
  "status.credential-missing": "\u51ED\u636E\u5F15\u7528\u5C1A\u672A\u914D\u7F6E\u3002",
  "status.teardown-incomplete": "\u6E20\u9053\u505C\u6B62\u672A\u5B8C\u6210\uFF1B\u4E3A\u9632\u6B62\u91CD\u590D\u6D88\u8D39\u8005\uFF0C\u5DF2\u963B\u6B62\u91CD\u65B0\u8FDE\u63A5\u3002",
  "status.session-mismatch": "\u6E20\u9053\u4F1A\u8BDD\u5F52\u5C5E\u4E0D\u5339\u914D\u3002",
  "project.project-groups-unavailable": "\u9879\u76EE\u5F52\u5C5E\u6682\u4E0D\u53EF\u7528\uFF1B\u73B0\u6709\u4F1A\u8BDD\u4FDD\u6301\u4E0D\u53D8\u3002",
  "project.project-group-failed": "\u9879\u76EE\u5F52\u5C5E\u672A\u5B8C\u6210\uFF1B\u8BF7\u68C0\u67E5\u9879\u76EE\u76EE\u5F55\u548C\u5BBF\u4E3B\u5143\u6570\u636E\u670D\u52A1\u3002"
};
var en = {
  "punct.fieldOpen": " (",
  "punct.fieldClose": ")",
  "punct.colon": ": ",
  "punct.question": "?",
  "field.cwdPlaceholder": "Absolute path, e.g. C:\\projects\\my-app",
  "channels.saved": "Saved",
  "channels.drafts": "drafts",
  "field.qqVisionProvider": "Vision provider (optional)",
  "field.qqVisionModel": "Vision model (optional; image input required)",
  "kind.qqbot": "QQ Bot",
  "field.qqAppId": "QQ Bot AppID",
  "field.qqOwner": "Owner OpenID (filled by QR binding)",
  "qq.setup": "Connect QQ Bot",
  "qq.hint": "Owner private chat only. Scan with QQ. Secrets stay in the host credential store. Save the channel before starting. Existing credential references can also be entered below.",
  "qq.connect": "Connect with QR code",
  "qq.refresh": "Refresh QR code",
  "qq.scan": "Scan with mobile QQ",
  "qq.waiting": "Preparing QR code\u2026",
  "qq.open": "Open official binding page",
  "qq.saving": "Saving credentials\u2026",
  "qq.complete": "Connected. Save and start the channel.",
  "qq.failed": "Binding did not finish. Please retry.",
  "qq.credentials": "QQ credential management",
  "qq.runtime": "Loaded transport version:",
  "qq.checkCredential": "Check credential status",
  "qq.manual": "Configure AppSecret manually",
  "qq.credentialReady": "Credential configured",
  "qq.credentialMissing": "Credential missing",
  "qq.credentialFailed": "Credential operation failed. Review and retry.",
  "qq.credentialSaved": "Credential saved in Host. Save the channel configuration.",
  "qq.credentialHint": "Creates a new reference and preserves the old credential. Secrets are never returned or stored in channel configuration.",
  "qq.saveCredential": "Save new credential",
  "qq.options": "QQ Bot settings",
  "qq.option.streaming": "Stream output",
  "qq.option.externalTurns": "Send desktop replies to this private chat",
  "qq.option.showToolResults": "Show successful tool results (errors always shown)",
  "qq.option.sendPresentedFiles": "Deliver presented files automatically (each requires approval)",
  "qq.maxFiles": "Maximum files per turn",
  "qq.deliveryHint": "Only workspace files declared by Host present are delivered, using existing upload approvals and size limits.",
  "qq.disabledHint": "Unavailable while the channel runs or the configuration is read-only. Stop the channel first and wait for the Host configuration to be ready.",
  "action.addAgent": "+ Add Agent",
  "action.createAgent": "Create Agent",
  "action.removeAgent": "Remove Agent",
  "action.removeChannel": "Remove channel",
  "action.cancel": "Cancel",
  "action.confirmRemove": "Confirm removal",
  "agent.create": "Add Agent",
  "agent.name": "Agent name",
  "agent.cwd": "Default project directory",
  "agent.cwdHint": "Prefills new channels only; existing channels keep their own directories.",
  "agent.hint": "An Agent is a configuration group in this plugin. Save an empty group first, then add channels; new channels use this directory by default.",
  "agent.empty": "Add an Agent first, then add its channels.",
  "notice.agentSaved": "Agent saved. You can now add channels.",
  "notice.removed": "Configuration removed; the Host will stop the affected channels. Session history, credentials and project files are kept.",
  "error.agentStale": "The Agent or channel configuration changed. Review the current configuration and try again.",
  "dialog.remove": "Remove configuration",
  "remove.title": "Remove configuration:",
  "remove.body": "This stops the enabled channels listed below and removes the selected configuration. Session history, Host credentials and project files are kept. DSH projects and other Agents are kept.",
  "remove.channels": "Affected saved channels:",
  "remove.enabled": "Will stop and remove configuration",
  "remove.disabled": "Stopped; will remove configuration",
  "remove.none": "No saved channels; no connections to stop.",
  "remove.drafts": "Unsaved channel drafts in the selected scope will also be discarded.",
  "issue.agents-limit": "At most 32 Agent groups.",
  "issue.agents-id": "Agent ids must be valid and unique.",
  "issue.agents-name": "Enter an Agent name of 1\u201380 characters.",
  "issue.agents-cwd": "Choose an absolute default project directory for the Agent.",
  "issue.agents-membership": "Each channel may belong to one Agent and must reference an existing channel.",
  "nav.title": "Messaging Channels",
  "summary": "Manage iMessage, Telegram and Weixin channels while reusing Host models and permissions. New channels start disabled.",
  "heading": "Messaging Channels",
  "intro": "Pick an Agent, then configure its channels. You may edit a draft while connected; saving affects only this channel.",
  "agentGroups": "Agent groups",
  "agentChannels": "Channels in this Agent",
  "agent.new": "New Agent",
  "project.none": "No project directory yet",
  "channelsUnit": "channels",
  "project.owned": "DSH project: ",
  "project.pending": "Project ownership is awaiting Host confirmation.",
  "model.inheritHint": "Models default to the DSH setting; each channel may override it.",
  "unit.channels": "channels",
  "syncing": "Syncing Host configuration\u2026",
  "reading": "Reading Host configuration; saving is unavailable for now.",
  "noBinding.title": "No channels yet",
  "noBinding.body": "Choose a channel type above. Save it first, then connect explicitly.",
  "action.start": "Start",
  "action.stop": "Stop",
  "action.save": "Save",
  "action.saving": "Saving\u2026",
  "action.discard": "Discard draft",
  "action.choose": "Choose directory\u2026",
  "action.continue": "Keep editing",
  "action.apply": "Apply and reconnect this channel",
  "notice.restored": "Restored the Host configuration for this channel.",
  "notice.dirty": "This channel has unsaved changes; switching keeps the draft.",
  "notice.clean": "This channel matches the saved Host configuration.",
  "notice.running": "The connection stays up while you edit the draft.",
  "notice.stopped": "A new or stopped channel; saving does not connect it.",
  "notice.identity": "The channel id and its existing data stay unchanged.",
  "notice.conflict": "The Host configuration changed and this draft has not overwritten it. Discard the draft to load the latest values.",
  "notice.saved": "Saved. Connection state below reflects the Host.",
  "notice.newDraft": "The new channel is neither saved nor connected.",
  "notice.draftUpdated": "The draft changed; save and confirm again.",
  "notice.unsaved": " \xB7 unsaved",
  "model.label": "Host model",
  "model.inherit": "Use DSH default",
  "model.current": "Current override",
  "model.unknown": " (not in catalog)",
  "model.reasoning": "Reasoning effort",
  "model.default": "Model default",
  "model.note": "Selecting a model overrides this channel only; \u201CUse DSH default\u201D removes the override. Other channels keep their own choice, and existing sessions keep the model and permissions recorded in them.",
  "details.label": "Project directory, connection and identity",
  "field.bindingId": "Channel id",
  "field.credential": "Credential reference (configured in Host)",
  "field.cwd": "Project directory",
  "field.cwdHint": "Changing the directory affects only this channel\u2019s project and session scope; the Agent group and other channels stay unchanged.",
  "field.permission": "Host permission preset",
  "permission.choose": "Choose a Host permission preset",
  "permission.unknown": " (not in Host catalog)",
  "field.weixinOwner": "Allowed Weixin user id",
  "field.weixinBase": "Weixin API origin",
  "confirm.title": "Apply changes to",
  "confirm.body": "This channel reconnects with a new channel session; the previous session history is retained. Other channels keep running.",
  "dialog.apply": "Apply channel changes",
  "error.models": "Could not read the Host model catalog.",
  "error.modelsUnavailable": "The Host model catalog is temporarily unavailable; the current selection can be kept.",
  "error.statusUnavailable": "The runtime status interface is unavailable.",
  "error.statusFailed": "Runtime status is temporarily unavailable.",
  "error.notWritable": "Host configuration is not ready for writing; the draft is kept.",
  "error.stale": "Another change updated this channel; the draft is kept. Discard it to load the current configuration.",
  "error.rejected": "The Host rejected the save; the draft is kept. Resolve the conflict or validation error, or discard to reload.",
  "error.mismatch": "The save was submitted but the Host value differs from the draft; the draft is kept for review.",
  "error.saveFailed": "The save was not confirmed; the draft is kept. Reload the Host configuration before retrying.",
  "error.pickFailed": "Directory selection did not complete; the path is unchanged.",
  "phase.stopped": "Stopped \xB7 not connected",
  "phase.starting": "Connecting",
  "phase.listening": "Connected",
  "phase.retrying": "Disconnected \xB7 reconnecting",
  "phase.failed": "Connection failed",
  "phase.stopping": "Stopping",
  "phase.error": "Connection failed",
  "phase.disabled": "Stopped \xB7 not connected",
  "phase.idle": "Not connected",
  "phase.unknown": "State unconfirmed \xB7 not verified",
  "phase.pending": "Waiting for Host state \xB7 not verified",
  "kind.imessage": "iMessage",
  "kind.telegram": "Telegram",
  "kind.weixin": "Weixin",
  "issue.too-many": "At most 32 channels.",
  "issue.id-format": "Channel id must be 1\u201364 letters, digits, underscores or hyphens.",
  "issue.id-duplicate": "Channel ids must be unique.",
  "issue.channel-id": "Invalid channel identity id.",
  "issue.channel-kind": "Unsupported channel kind; only iMessage, Telegram, Weixin and QQ Bot are supported.",
  "config.unsupported": "Review the Host configuration first. This page does not automatically delete bindings, Agent groups, credentials or sessions.",
  "issue.cwd-absolute": "Choose an absolute project path.",
  "issue.credential-ref": "Enter a credential reference configured in the Host.",
  "issue.permission-preset": "Choose a permission preset that exists in the Host.",
  "issue.channel-field": "This field is required.",
  "issue.channel-format": "Invalid field format.",
  "issue.weixin-owner": "Enter the Weixin user id.",
  "issue.weixin-origin": "Enter a valid API origin.",
  "issue.account-duplicate": "Only one consumer may use the same account or project.",
  "field.projectId": "Project id",
  "field.senderPhoneNumber": "Allowed sender phone (E.164)",
  "field.assignedPhoneNumber": "Assigned phone (E.164)",
  "field.botId": "Bot id",
  "field.ownerUserId": "Allowed user id",
  "field.accountId": "Account id",
  "status.config-invalid": "The configuration is invalid; current connections are kept. Fix it and save again.",
  "status.telegram-verify": "The Telegram bot identity request failed. Retrying.",
  "status.telegram-poll": "Could not fetch Telegram updates. Retrying.",
  "status.telegram-admission": "DSH could not process a received Telegram update. Retrying.",
  "status.telegram-checkpoint": "Could not save Telegram receive progress. Retrying.",
  "status.activation-failed": "The channel did not connect; check the log and the identity, directory, model and credential settings.",
  "status.workspace-missing": "The project directory is missing or not accessible.",
  "status.preset-missing": "The Host permission preset does not exist.",
  "status.model-missing": "The selected model or reasoning effort is not in the Host catalog.",
  "status.credential-missing": "The credential reference is not configured.",
  "status.teardown-incomplete": "Teardown did not complete; reconnection is blocked to avoid a duplicate consumer.",
  "status.session-mismatch": "The channel session ownership does not match.",
  "project.project-groups-unavailable": "Project ownership is temporarily unavailable; existing sessions are unchanged.",
  "project.project-group-failed": "Project ownership did not complete; check the directory and Host metadata services."
};
var dictionaries = { en, zh };
function fallbackTranslate(key) {
  return zh[key] ?? key;
}

// src/client/Panel.tsx
var import_jsx_runtime3 = require("react/jsx-runtime");
var labels = {
  imessage: "kind.imessage",
  telegram: "kind.telegram",
  weixin: "kind.weixin",
  qqbot: "kind.qqbot"
};
var channelFields = {
  imessage: [["projectId", "field.projectId"], ["senderPhoneNumber", "field.senderPhoneNumber"], ["assignedPhoneNumber", "field.assignedPhoneNumber"]],
  telegram: [["botId", "field.botId"], ["ownerUserId", "field.ownerUserId"]],
  weixin: [["accountId", "field.accountId"]],
  qqbot: [["appId", "field.qqAppId"], ["ownerUserId", "field.qqOwner"], ["visionProvider", "field.qqVisionProvider"], ["visionModel", "field.qqVisionModel"]]
};
function translate(ctx) {
  const bound = ctx.locale?.bind(NS);
  return bound ?? fallbackTranslate;
}
var phaseKey = (phase) => `phase.${isPhase(phase) ? phase : "unknown"}`;
function phaseLabel(phase, enabled, t = fallbackTranslate) {
  return phase === void 0 ? enabled ? t("phase.pending") : t("phase.stopped") : t(phaseKey(phase));
}
var statusTone = (phase) => phase === "listening" ? "is-ok" : phase === "starting" || phase === "retrying" || phase === "stopping" ? "is-warn" : phase === "failed" || phase === "error" ? "is-error" : "is-idle";
var shortId = (value) => value.length > 14 ? `${value.slice(0, 8)}\u2026${value.slice(-4)}` : value;
function issueText(issue, t) {
  const field = issue.field ? `${t("punct.fieldOpen")}${t(`field.${issue.field}`)}${t("punct.fieldClose")}` : "";
  const body = `${t(`issue.${issue.code}`)}${field}`;
  return issue.bindingId ? `${issue.bindingId} \xB7 ${body}` : body;
}
function validateBindings(bindings, t = fallbackTranslate) {
  const issue = bindingIssues(bindings)[0];
  return issue === void 0 ? void 0 : issueText(issue, t);
}
function ChannelPanel({ ctx, channelForm, view, presets }) {
  const [t, setT] = (0, import_react3.useState)(() => translate(ctx));
  (0, import_react3.useEffect)(() => {
    setT(() => translate(ctx));
    return ctx.locale?.subscribe(() => setT(() => translate(ctx)));
  }, [ctx]);
  if (view === "summary") return t("summary");
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(ChannelEditor, { ctx, form: channelForm, t, presets });
}
var canonical = (value) => {
  if (Array.isArray(value)) return value.map(canonical);
  if (!value || typeof value !== "object") return value;
  const object = "kind" in value && value.kind === "qqbot" ? { streaming: true, showToolResults: false, sendPresentedFiles: true, maxFiles: 4, externalTurns: "c2c", ...value } : value;
  return Object.fromEntries(Object.entries(object).filter(([, v]) => v !== void 0).sort(([a], [b]) => a.localeCompare(b)).map(([k, v]) => [k, canonical(v)]));
};
var same = (a, b) => JSON.stringify(canonical(a)) === JSON.stringify(canonical(b));
function ChannelEditor({ ctx, form, t, presets }) {
  const snapshot = (0, import_react3.useSyncExternalStore)((listener) => form.subscribe(listener), () => form.getSnapshot(), () => form.getSnapshot());
  const persisted = snapshot.value?.bindings ?? [];
  const unsupported = persisted.some((b) => !isChannelKind(b.channel.kind));
  const [edits, setEdits] = (0, import_react3.useState)({}), [selectedId, setSelectedId] = (0, import_react3.useState)(persisted[0]?.id ?? "");
  const [selectedAgentId, setSelectedAgentId] = (0, import_react3.useState)(""), [newAgent, setNewAgent] = (0, import_react3.useState)(null);
  const [removal, setRemoval] = (0, import_react3.useState)(null);
  const [busy, setBusy] = (0, import_react3.useState)(false), [notice, setNotice] = (0, import_react3.useState)(""), [failure, setFailure] = (0, import_react3.useState)(false);
  const [confirmation, setConfirmation] = (0, import_react3.useState)(null);
  const [catalog, setCatalog] = (0, import_react3.useState)(), [modelsError, setModelsError] = (0, import_react3.useState)("");
  const [runtime, setRuntime] = (0, import_react3.useState)([]), [statusError, setStatusError] = (0, import_react3.useState)("");
  const [projects, setProjects] = (0, import_react3.useState)([]);
  const confirmRef = (0, import_react3.useRef)(null), confirmButton = (0, import_react3.useRef)(null);
  const metadataIssue = agentGroupIssue(persisted, snapshot.value?.agents ?? []);
  const savedGroups = resolveAgentGroups(persisted, metadataIssue ? [] : snapshot.value?.agents);
  const groups = savedGroups.map((agent) => ({ ...agent, bindingIds: [...agent.bindingIds, ...Object.values(edits).filter((e) => !e.base && e.agentId === agent.id && !persisted.some((b) => b.id === e.value.id)).map((e) => e.value.id)] }));
  const baseRows = [...persisted, ...Object.values(edits).filter((e) => e.base === void 0 && savedGroups.some((g) => g.id === e.agentId) && !persisted.some((b) => b.id === e.value.id)).map((e) => e.value)];
  const group = groups.find((g) => g.id === selectedAgentId) ?? groups[0];
  const id = group?.bindingIds.includes(selectedId) ? selectedId : group?.bindingIds[0] ?? "";
  const current = persisted.find((b) => b.id === id), edit = edits[id], binding = edit?.value ?? current;
  const writable = snapshot.writable && snapshot.status === "ready" && snapshot.revision !== void 0 && !metadataIssue;
  const dirty = Boolean(edit && !same(edit.value, edit.base)), conflict = Boolean(edit && !same(edit.base, current));
  const status = runtime.find((s) => s.id === id), selected = binding?.model ? JSON.stringify([binding.model.provider, binding.model.model]) : "";
  const model = catalog?.groups.find((g) => g.id === binding?.model?.provider)?.models.find((m) => m.id === binding?.model?.model);
  const preset = presets?.options.find((option) => option.value === binding?.permissionPreset);
  const presetListed = presets === void 0 || preset !== void 0 || !binding?.permissionPreset;
  const project = current ? projects.find((p) => p.bindingIds.includes(id)) : void 0;
  const statusMessage = (code) => {
    const text2 = t(`status.${code}`);
    return text2 === `status.${code}` ? code : text2;
  };
  (0, import_react3.useEffect)(() => {
    let live = true;
    let claim;
    const unavailable = () => {
      if (live) setModelsError(t("error.modelsUnavailable"));
    };
    const read = async (load) => {
      try {
        const result = await load();
        if (!live) return;
        if (result.ok) {
          setCatalog(result.value);
          setModelsError("");
        } else setModelsError(t("error.models"));
      } catch {
        unavailable();
      }
    };
    try {
      const session = ctx.remote.session;
      if (typeof session.modelCatalog === "function") {
        const catalog2 = session.modelCatalog.bind(session);
        void read(catalog2);
      } else {
        unavailable();
        claim = ctx.inject(["remote.models"], (scoped) => {
          const models = scoped.remote.models;
          if (models) void read(() => models.catalog());
          return () => {
          };
        });
        void Promise.resolve(claim).catch(unavailable);
      }
    } catch {
      unavailable();
    }
    return () => {
      live = false;
      if (claim) void claim.dispose().catch(() => {
      });
    };
  }, [ctx, t]);
  (0, import_react3.useEffect)(() => {
    let live = true;
    const controller = new AbortController();
    const loadProjects = async () => {
      const api = ctx.remote.channelProjects;
      if (!api) return;
      try {
        const result = await api.status();
        if (live && result.ok) setProjects(result.value.projects);
      } catch {
      }
    };
    const apply2 = (value) => {
      if (!live) return;
      setRuntime(value.bindings);
      setStatusError(value.configError ? statusMessage(value.configError) : "");
    };
    void (async () => {
      const api = ctx.remote.channels;
      if (!api) {
        if (live) setStatusError(t("error.statusUnavailable"));
        return;
      }
      try {
        for await (const frame of api.statusStream(controller.signal)) {
          if (!live) break;
          apply2(frame);
          void loadProjects();
        }
      } catch {
        if (live) setStatusError(t("error.statusFailed"));
      }
    })();
    return () => {
      live = false;
      controller.abort();
    };
  }, [ctx, t]);
  (0, import_react3.useEffect)(() => {
    if (!confirmation && !removal) return;
    const previous = document.activeElement;
    confirmButton.current?.focus();
    const keyboard = (event) => {
      if (event.key === "Escape") {
        setConfirmation(null);
        setRemoval(null);
      }
      if (event.key === "Tab") {
        const buttons = confirmRef.current?.querySelectorAll("button:not(:disabled)");
        const first = buttons?.[0], last = buttons?.[buttons.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };
    window.addEventListener("keydown", keyboard);
    return () => {
      window.removeEventListener("keydown", keyboard);
      previous?.isConnected && previous.focus();
    };
  }, [confirmation, removal]);
  const update = (change) => {
    if (!binding) return;
    const target = id, original = current;
    setEdits((previous) => {
      const before = previous[target] ?? { value: structuredClone(binding), ...original ? { base: structuredClone(original) } : {} }, next = { ...before, value: change(before.value) };
      return { ...previous, [target]: next };
    });
    setConfirmation(null);
    setRemoval(null);
  };
  const discard = () => {
    setEdits((previous) => {
      const next = { ...previous };
      delete next[id];
      return next;
    });
    setConfirmation(null);
    setNotice(t("notice.restored"));
    setFailure(false);
  };
  const fail = (text2) => {
    setNotice(text2);
    setFailure(true);
  };
  const write = async (latest, rows, agents) => {
    if (!latest.writable || latest.revision === void 0 || latest.status !== "ready") {
      fail(t("error.notWritable"));
      return false;
    }
    const invalid = validateBindings(rows, t), agentIssue = agentGroupIssue(rows, agents);
    if (invalid || agentIssue) {
      fail(invalid ?? t(`issue.${agentIssue}`));
      return false;
    }
    setBusy(true);
    setNotice("");
    setFailure(false);
    try {
      const accepted = await form.mutate([{ op: "set", path: ["bindings"], value: rows }, { op: "set", path: ["agents"], value: agents }], latest.revision);
      if (!accepted) {
        fail(t("error.rejected"));
        return false;
      }
      const acknowledged = form.getSnapshot().value;
      if (!same(acknowledged?.bindings ?? [], rows) || !same(acknowledged?.agents ?? [], agents)) {
        fail(t("error.mismatch"));
        return false;
      }
      return true;
    } catch {
      fail(t("error.saveFailed"));
      return false;
    } finally {
      setBusy(false);
    }
  };
  const commit = async (target, value, expected, requiresDraft = false) => {
    const latest = form.getSnapshot(), rows = latest.value?.bindings ?? [], actual = rows.find((b) => b.id === target);
    if (requiresDraft && !same(edits[target]?.value ?? actual, value)) {
      fail(t("notice.draftUpdated"));
      setConfirmation(null);
      return;
    }
    if (!same(actual, expected)) {
      fail(t("error.stale"));
      setConfirmation(null);
      return;
    }
    const agents = resolveAgentGroups(rows, latest.value?.agents);
    if (!actual) {
      const agent = agents.find((g) => g.id === edits[target]?.agentId);
      if (!agent) {
        fail(t("error.agentStale"));
        return;
      }
      agent.bindingIds.push(target);
    }
    const next = actual ? rows.map((b) => b.id === target ? value : b) : [...rows, value];
    setConfirmation(null);
    if (await write(latest, next, agents)) {
      setEdits((previous) => {
        const result = { ...previous };
        delete result[target];
        return result;
      });
      setNotice(t("notice.saved"));
    }
  };
  const createAgent = async () => {
    if (!newAgent) return;
    const latest = form.getSnapshot(), rows = latest.value?.bindings ?? [], agents = resolveAgentGroups(rows, latest.value?.agents);
    const agent = { id: `agent-${crypto.randomUUID()}`, name: newAgent.name.trim(), cwd: newAgent.cwd, bindingIds: [] };
    if (await write(latest, rows, [...agents, agent])) {
      setSelectedAgentId(agent.id);
      setSelectedId("");
      setNewAgent(null);
      setNotice(t("notice.agentSaved"));
    }
  };
  const requestRemoval = (kind) => {
    if (!group) return;
    const agent = savedGroups.find((g) => g.id === group.id);
    const ids = kind === "agent" ? group.bindingIds : [id];
    setConfirmation(null);
    setRemoval({ kind, agent: structuredClone(agent), rows: structuredClone(persisted.filter((b) => ids.includes(b.id))), draftIds: ids.filter((key) => edits[key] !== void 0), label: kind === "agent" ? group.name : `${group.name} / ${binding ? t(labels[binding.channel.kind]) : id}` });
  };
  const remove = async () => {
    if (!removal) return;
    const latest = form.getSnapshot(), rows = latest.value?.bindings ?? [], agents = resolveAgentGroups(rows, latest.value?.agents);
    const agent = agents.find((g) => g.id === removal.agent.id);
    const confirmedIds = new Set(removal.rows.map((row) => row.id));
    const savedDraft = removal.draftIds.some((key) => !confirmedIds.has(key) && rows.some((row) => row.id === key));
    if (savedDraft || !same(agent, removal.agent) || removal.rows.some((row) => !same(rows.find((b) => b.id === row.id), row))) {
      setRemoval(null);
      fail(t("error.agentStale"));
      return;
    }
    const nextAgents = removal.kind === "agent" ? agents.filter((g) => g.id !== removal.agent.id) : agents.map((g) => ({ ...g, bindingIds: g.bindingIds.filter((key) => !confirmedIds.has(key)) }));
    if (await write(latest, rows.filter((b) => !confirmedIds.has(b.id)), nextAgents)) {
      const localIds = /* @__PURE__ */ new Set([...confirmedIds, ...removal.draftIds]);
      setEdits((previous) => Object.fromEntries(Object.entries(previous).filter(([key]) => !localIds.has(key))));
      setRemoval(null);
      setSelectedId("");
      setNotice(t("notice.removed"));
    }
  };
  const requestSave = () => {
    if (!binding) return;
    const invalid = validateBindings([binding], t);
    if (invalid) {
      fail(invalid);
      return;
    }
    if (conflict) {
      fail(t("error.stale"));
      return;
    }
    if (current?.enabled && !same(binding, current)) {
      setConfirmation({ id, value: structuredClone(binding), expected: structuredClone(current) });
      return;
    }
    void commit(id, structuredClone(binding), edit?.base);
  };
  const choose = async () => {
    const target = id, original = current;
    setConfirmation(null);
    try {
      const path = await ctx.uiWorkspace.pickDirectory();
      if (path !== null) {
        setConfirmation(null);
        setEdits((previous) => {
          const row = previous[target]?.value ?? original;
          if (!row) return previous;
          const before = previous[target] ?? { value: row, ...original ? { base: structuredClone(original) } : {} };
          return { ...previous, [target]: { ...before, value: { ...before.value, cwd: path } } };
        });
      }
    } catch {
      fail(t("error.pickFailed"));
    }
  };
  const add = (kind) => {
    if (!group) return;
    const key = `${kind}-${crypto.randomUUID().slice(0, 8)}`, value = { id: key, enabled: false, cwd: group.cwd, credentialRef: "", permissionPreset: current?.permissionPreset ?? "", channel: { id: key, kind }, ...kind === "weixin" ? { weixin: { ownerUserId: "", baseUrl: "" } } : {} };
    setEdits((previous) => ({ ...previous, [key]: { value, agentId: group.id } }));
    setSelectedAgentId(group.id);
    setSelectedId(key);
    setNotice(t("notice.newDraft"));
  };
  const chooseAgentDirectory = async () => {
    try {
      const path = await ctx.uiWorkspace.pickDirectory();
      if (path !== null) setNewAgent((previous) => previous ? { ...previous, cwd: path } : previous);
    } catch {
      fail(t("error.pickFailed"));
    }
  };
  if (unsupported) return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("section", { className: "dsh-channel-panel", children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("style", { children: styles }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("h2", { children: t("heading") }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { role: "alert", className: "dsh-channel-notice dsh-channel-error", children: t("issue.channel-kind") }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "dsh-channel-muted", children: t("config.unsupported") })
  ] });
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("section", { className: "dsh-channel-panel", children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("style", { children: styles }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("h2", { children: t("heading") }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "dsh-channel-muted", children: t("intro") }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "dsh-channel-toolbar", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { className: "dsh-channel-add", disabled: busy || !writable || groups.length >= MAX_AGENTS, onClick: () => setNewAgent({ name: "", cwd: "" }), children: t("action.addAgent") }) }),
    newAgent && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("form", { className: "dsh-channel-card", "aria-label": t("agent.create"), onSubmit: (event) => {
      event.preventDefault();
      void createAgent();
    }, children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("fieldset", { disabled: busy, style: { border: 0, padding: 0, margin: 0 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "dsh-channel-grid", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Field, { label: t("agent.name"), value: newAgent.name, set: (name) => setNewAgent((previous) => previous ? { ...previous, name } : previous) }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("label", { className: "dsh-channel-field", children: [
          t("agent.cwd"),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "dsh-channel-path", children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("input", { "aria-label": t("agent.cwd"), value: newAgent.cwd, onChange: (event) => {
              const cwd = event.target.value;
              setNewAgent((previous) => previous ? { ...previous, cwd } : previous);
            } }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", onClick: () => void chooseAgentDirectory(), children: t("action.choose") })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "dsh-channel-muted", children: t("agent.hint") }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "dsh-channel-actions", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", onClick: () => setNewAgent(null), children: t("action.cancel") }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { className: "dsh-channel-primary", disabled: !writable, children: t("action.createAgent") })
      ] })
    ] }) }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "dsh-agent-layout", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("nav", { className: "dsh-agent-tabs", "aria-label": t("agentGroups"), children: groups.map((g) => /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { "aria-pressed": g.id === group?.id, onClick: () => {
        setSelectedAgentId(g.id);
        setSelectedId(g.bindingIds[0] ?? "");
        setConfirmation(null);
        setRemoval(null);
        setNotice("");
      }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("strong", { children: g.name }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { children: [
          g.bindingIds.length,
          " ",
          t("channelsUnit")
        ] })
      ] }, g.id)) }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "dsh-agent-detail", children: [
        group && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("header", { className: "dsh-agent-header", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "dsh-channel-heading", children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("h3", { children: group.name }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { className: "dsh-channel-danger", disabled: busy || !writable, onClick: () => requestRemoval("agent"), children: t("action.removeAgent") })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("p", { className: "dsh-channel-path-text", children: [
            t("agent.cwd"),
            t("punct.colon"),
            group.cwd || t("project.none")
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "dsh-channel-muted", children: t("agent.cwdHint") }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "dsh-channel-muted", children: t("model.inheritHint") })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "dsh-channel-toolbar", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "dsh-channel-actions", children: Object.entries(labels).map(([kind, key]) => /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { className: "dsh-channel-add", disabled: busy || baseRows.length >= 32 || !writable || !group, onClick: () => add(kind), children: [
            "\uFF0B ",
            t(key)
          ] }, kind)) }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "dsh-channel-muted", children: [
            t("channels.saved"),
            " ",
            persisted.length,
            " ",
            t("channelsUnit"),
            baseRows.length > persisted.length ? ` \xB7 ${baseRows.length - persisted.length} ${t("channels.drafts")}` : ""
          ] })
        ] }),
        snapshot.status !== "ready" && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "dsh-channel-notice", children: snapshot.value ? t("syncing") : t("reading") }),
        notice && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { role: failure ? "alert" : "status", className: `dsh-channel-notice ${failure ? "dsh-channel-error" : ""}`, children: notice }),
        metadataIssue && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { role: "alert", className: "dsh-channel-notice dsh-channel-error", children: t(`issue.${metadataIssue}`) }),
        statusError && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "dsh-channel-muted", children: statusError }),
        !group && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "dsh-channel-muted", children: t("agent.empty") }),
        !binding && group && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "dsh-channel-card", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("h3", { children: t("noBinding.title") }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "dsh-channel-muted", children: t("noBinding.body") })
        ] }),
        group && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("nav", { className: "dsh-channel-tabs", "aria-label": t("agentChannels"), children: group.bindingIds.map((key) => {
          const b = baseRows.find((v) => v.id === key);
          return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { "aria-pressed": key === id, onClick: () => {
            setSelectedId(key);
            setConfirmation(null);
            setRemoval(null);
            setNotice("");
          }, children: [
            t(labels[b.channel.kind]),
            edits[key] && !same(edits[key].value, edits[key].base) ? t("notice.unsaved") : ""
          ] }, key);
        }) }),
        binding && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("article", { className: "dsh-channel-card", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "dsh-channel-heading", children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("h3", { children: [
              t(labels[binding.channel.kind]),
              " ",
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: `dsh-channel-badge dsh-channel-status ${statusTone(status?.phase)}`, children: phaseLabel(status?.phase, current?.enabled ?? false, t) })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { disabled: busy || dirty || !current || !writable, onClick: () => current && void commit(id, { ...current, enabled: !current.enabled }, current), children: current?.enabled ? t("action.stop") : t("action.start") })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("p", { className: "dsh-channel-muted", children: [
            current?.enabled ? t("notice.running") : t("notice.stopped"),
            " ",
            t("notice.identity")
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "dsh-channel-muted", title: project ? `${project.id} \xB7 ${project.cwd}` : void 0, children: project ? `${t("project.owned")}${project.title} \xB7 ${shortId(project.id)}` : t("project.pending") }),
          conflict && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { role: "alert", className: "dsh-channel-notice dsh-channel-error", children: t("notice.conflict") }),
          status?.error && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { role: "alert", className: "dsh-channel-notice dsh-channel-error", children: statusMessage(status.error) }),
          binding.channel.kind === "qqbot" ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(QQBotSetup, { ctx, t, disabled: busy || !writable || !!current?.enabled, onBound: (value) => update((b) => ({ ...b, credentialRef: value.credentialRef, channel: { ...b.channel, appId: value.appId, ownerUserId: value.ownerUserId } })) }) : null,
          binding.channel.kind === "qqbot" ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(QQBotCredentials, { ctx, t, reference: binding.credentialRef, disabled: busy || !writable || !!current?.enabled, onSaved: (credentialRef) => update((b) => ({ ...b, credentialRef })) }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("fieldset", { disabled: busy || !writable, style: { border: 0, padding: 0, margin: 0 }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "dsh-channel-stack", children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("label", { className: "dsh-channel-field", children: [
                t("model.label"),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("select", { value: selected, onChange: (e) => {
                  const value = e.target.value;
                  update((b) => {
                    const { model: _, ...rest } = b;
                    return value ? { ...rest, model: { provider: JSON.parse(value)[0], model: JSON.parse(value)[1] } } : rest;
                  });
                }, children: [
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("option", { value: "", children: [
                    t("model.inherit"),
                    catalog ? ` \xB7 ${catalog.default.model}` : ""
                  ] }),
                  binding.model && !catalog?.groups.some((g) => g.id === binding.model?.provider && g.models.some((m) => m.id === binding.model?.model)) && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("option", { value: selected, children: [
                    t("model.current"),
                    " \xB7 ",
                    binding.model.provider,
                    "/",
                    binding.model.model,
                    t("model.unknown")
                  ] }),
                  catalog?.groups.map((g) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("optgroup", { label: g.name, children: g.models.map((m) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("option", { value: JSON.stringify([g.id, m.id]), children: m.name }, m.id)) }, g.id))
                ] })
              ] }),
              model?.reasoning && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("label", { className: "dsh-channel-field", children: [
                t("model.reasoning"),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("select", { value: binding.model?.reasoningEffort ?? "", onChange: (e) => {
                  const value = e.target.value;
                  update((b) => {
                    if (!b.model) return b;
                    const { reasoningEffort: _, ...selection } = b.model;
                    return { ...b, model: { ...selection, ...value ? { reasoningEffort: value } : {} } };
                  });
                }, children: [
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("option", { value: "", children: t("model.default") }),
                  model.reasoning.efforts.map((e) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("option", { value: e.id, children: e.name }, e.id))
                ] })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "dsh-channel-muted", children: t("model.note") }),
            binding.channel.kind === "qqbot" ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("details", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("summary", { children: t("qq.options") }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "dsh-channel-options", children: [
                ["streaming", "showToolResults", "sendPresentedFiles"].map((key) => /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("label", { className: "dsh-channel-option", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("input", { type: "checkbox", checked: binding.channel[key] === void 0 ? key !== "showToolResults" : !!binding.channel[key], onChange: (e) => {
                    const checked = e.target.checked;
                    update((b) => ({ ...b, channel: { ...b.channel, [key]: checked } }));
                  } }),
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: t(`qq.option.${key}`) })
                ] }, key)),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("label", { className: "dsh-channel-option", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("input", { type: "checkbox", checked: binding.channel.externalTurns !== "off", onChange: (e) => {
                    const value = e.target.checked ? "c2c" : "off";
                    update((b) => ({ ...b, channel: { ...b.channel, externalTurns: value } }));
                  } }),
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: t("qq.option.externalTurns") })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("label", { className: "dsh-channel-inline", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: t("qq.maxFiles") }),
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("input", { type: "number", min: 1, max: 32, value: Number(binding.channel.maxFiles ?? 4), onChange: (e) => {
                    const value = e.target.valueAsNumber;
                    if (Number.isInteger(value)) update((b) => ({ ...b, channel: { ...b.channel, maxFiles: value } }));
                  } })
                ] })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "dsh-channel-muted", children: t("qq.deliveryHint") })
            ] }) : null,
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("details", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("summary", { children: t("details.label") }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "dsh-channel-grid", children: [
                /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("label", { className: "dsh-channel-field", children: [
                  t("field.bindingId"),
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("input", { value: binding.id, readOnly: true })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Field, { label: t("field.credential"), value: binding.credentialRef, set: (value) => update((b) => ({ ...b, credentialRef: value })) }),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("label", { className: "dsh-channel-field dsh-channel-wide", children: [
                  t("field.cwd"),
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "dsh-channel-path", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("input", { "aria-label": t("field.cwd"), value: binding.cwd, placeholder: t("field.cwdPlaceholder"), onChange: (e) => {
                      const value = e.target.value;
                      update((b) => ({ ...b, cwd: value }));
                    } }),
                    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { onClick: () => void choose(), children: t("action.choose") })
                  ] })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "dsh-channel-muted dsh-channel-wide", children: t("field.cwdHint") }),
                presets ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("label", { className: "dsh-channel-field", children: [
                  t("field.permission"),
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("select", { value: binding.permissionPreset, disabled: busy || !writable, onChange: (e) => update((b) => ({ ...b, permissionPreset: e.target.value })), children: [
                    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("option", { value: "", children: t("permission.choose") }),
                    !presetListed ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("option", { value: binding.permissionPreset, children: [
                      binding.permissionPreset,
                      t("permission.unknown")
                    ] }) : null,
                    presets.options.map((option) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("option", { value: option.value, children: option.name }, option.value))
                  ] }),
                  preset?.description ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "dsh-channel-muted", children: preset.description }) : null
                ] }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Field, { label: t("field.permission"), value: binding.permissionPreset, set: (value) => update((b) => ({ ...b, permissionPreset: value })) }),
                channelFields[binding.channel.kind].map(([field, key]) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Field, { label: t(key), value: String(binding.channel[field] ?? ""), set: (value) => update((b) => {
                  const channel = { ...b.channel };
                  if (b.channel.kind === "qqbot" && ["visionProvider", "visionModel"].includes(field) && !value.trim()) delete channel[field];
                  else channel[field] = value;
                  return { ...b, channel };
                }) }, field)),
                binding.channel.kind === "weixin" && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Field, { label: t("field.weixinOwner"), value: binding.weixin?.ownerUserId ?? "", set: (value) => update((b) => ({ ...b, weixin: { ownerUserId: value, baseUrl: b.weixin?.baseUrl ?? "" } })) }),
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Field, { label: t("field.weixinBase"), value: binding.weixin?.baseUrl ?? "", set: (value) => update((b) => ({ ...b, weixin: { ownerUserId: b.weixin?.ownerUserId ?? "", baseUrl: value } })) })
                ] })
              ] })
            ] })
          ] }),
          confirmation?.id === id && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { ref: confirmRef, role: "dialog", "aria-modal": "true", "aria-label": t("dialog.apply"), className: "dsh-channel-notice", onKeyDown: (event) => {
            if (event.key === "Escape") setConfirmation(null);
          }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("strong", { children: [
              t("confirm.title"),
              " ",
              group?.name,
              " / ",
              t(labels[binding.channel.kind]),
              t("punct.question")
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { children: t("confirm.body") }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "dsh-channel-actions", children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { className: "dsh-channel-ghost", onClick: () => setConfirmation(null), children: t("action.continue") }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { ref: confirmButton, className: "dsh-channel-primary", disabled: busy, onClick: () => void commit(confirmation.id, confirmation.value, confirmation.expected, true), children: t("action.apply") })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "dsh-channel-footer", children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "dsh-channel-muted", children: dirty ? t("notice.dirty") : t("notice.clean") }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "dsh-channel-actions", children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { className: "dsh-channel-danger", disabled: busy || !writable, onClick: () => requestRemoval("channel"), children: t("action.removeChannel") }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { className: "dsh-channel-ghost", disabled: busy || !dirty, onClick: discard, children: t("action.discard") }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { className: "dsh-channel-primary", disabled: busy || !dirty || !writable, onClick: requestSave, children: busy ? t("action.saving") : t("action.save") })
            ] })
          ] })
        ] }, id),
        removal && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "dsh-channel-modal", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { ref: confirmRef, role: "dialog", "aria-modal": "true", "aria-label": t("dialog.remove"), className: "dsh-channel-notice", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("strong", { children: [
            t("remove.title"),
            " ",
            removal.label
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { children: t("remove.body") }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { children: t("remove.channels") }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("ul", { children: removal.rows.length ? removal.rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("li", { children: [
            row.id,
            " \xB7 ",
            t(labels[row.channel.kind]),
            " \xB7 ",
            row.enabled ? t("remove.enabled") : t("remove.disabled")
          ] }, row.id)) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("li", { children: t("remove.none") }) }),
          removal.draftIds.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { children: t("remove.drafts") }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "dsh-channel-actions", children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { className: "dsh-channel-ghost", ref: confirmButton, disabled: busy, onClick: () => setRemoval(null), children: t("action.cancel") }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { className: "dsh-channel-danger", disabled: busy || !writable, onClick: () => void remove(), children: t("action.confirmRemove") })
          ] })
        ] }) }),
        modelsError && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "dsh-channel-muted", children: modelsError }),
        catalog?.failures.length ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "dsh-channel-muted", children: t("error.modelsUnavailable") }) : null
      ] })
    ] })
  ] });
}
function Field({ label, value, set }) {
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("label", { className: "dsh-channel-field", children: [
    label,
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("input", { value, autoComplete: "off", spellCheck: false, onChange: (e) => set(e.target.value) })
  ] });
}

// src/client/bootstrap.tsx
var PERMISSION_CATALOG_TIMEOUT_MS = 1500;
async function readPermissionCatalog(ctx) {
  let settle = () => {
  };
  const catalog = new Promise((resolve) => {
    settle = resolve;
  });
  const claim = ctx.inject(["remote.permissionPresets"], (scoped) => {
    const api = scoped.remote.permissionPresets;
    if (api) void api.catalog().then((result) => settle(result.ok ? result.value : void 0), () => settle(void 0));
    else settle(void 0);
    return () => settle(void 0);
  });
  let timer;
  try {
    const timeout = new Promise((resolve) => {
      timer = setTimeout(() => resolve(void 0), PERMISSION_CATALOG_TIMEOUT_MS);
    });
    const presets = await Promise.race([catalog, timeout]);
    return { dispose: async () => {
      await claim?.dispose?.();
    }, ...presets === void 0 ? {} : { presets } };
  } catch (error) {
    await claim?.dispose?.();
    throw error;
  } finally {
    if (timer !== void 0) clearTimeout(timer);
  }
}
async function installPanel(ctx, contribution) {
  const releases = [ctx.locale?.register(NS, "en", dictionaries.en), ctx.locale?.register(NS, "zh", dictionaries.zh)].filter((release) => release !== void 0);
  const releaseLocale = () => {
    for (const release of releases.splice(0).reverse()) release();
  };
  const unmount = await ctx.remote.$mount(contribution).catch((error) => {
    releaseLocale();
    throw error;
  });
  const permission = await readPermissionCatalog(ctx).catch(() => ({ dispose: async () => {
  } }));
  let pageScope;
  try {
    pageScope = ctx.inject(["remote.channels", "remote.channelProjects", "remote.qqBotSetup"], (scoped) => {
      const form = scoped.configForms.get("dsh-channels");
      return scoped.configForms.whileServed(["dsh-channels"], () => scoped.slots.inject("settings.section", () => scoped.slots.register({
        name: "settings.section",
        id: "dsh-channels",
        order: 55,
        // A thunk is re-read on every projection, so the navigation label follows the active locale.
        label: () => (scoped.locale?.bind(NS) ?? fallbackTranslate)("nav.title"),
        inject: () => ({ ctx: scoped, channelForm: form, presets: permission.presets })
      }, ChannelPanel)));
    });
    await pageScope;
  } catch (error) {
    try {
      await pageScope?.dispose();
    } finally {
      await permission.dispose();
      releaseLocale();
      await unmount?.();
    }
    throw error;
  }
  let disposal;
  return () => disposal ??= (async () => {
    try {
      await pageScope?.dispose();
    } finally {
      await permission.dispose();
      releaseLocale();
      await unmount?.();
    }
  })();
}

// src/client/index.tsx
var inject = ["slots", "configForms", "uiWorkspace", "locale", "remote", "remote.session"];
async function apply(context) {
  return installPanel(context, TYPERT_REMOTE);
}
return module.exports;}});
//# sourceMappingURL=client.js.map
