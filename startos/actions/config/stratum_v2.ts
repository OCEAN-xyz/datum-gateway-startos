import { utils } from '@start9labs/start-sdk'
import { configJson } from '../../fileModels/datum_gateway_config.json'
import { i18n } from '../../i18n'
import { sdk } from '../../sdk'
import { stratumV2Port } from '../../utils'

const { InputSpec, Value } = sdk

const inputSpec = InputSpec.of({
  enabled: Value.toggle({
    name: i18n('Enable Stratum V2'),
    description: i18n('Accept Stratum V2 connections on port 23335.'),
    default: true,
  }),
  max_clients_per_thread: Value.number({
    name: i18n('Maximum Clients Per Thread'),
    required: false,
    default: null,
    placeholder: '128',
    integer: true,
    min: 1,
    max: 4096,
  }),
  max_threads: Value.number({
    name: i18n('Max Threads'),
    required: false,
    default: null,
    placeholder: '4',
    integer: true,
    min: 1,
    max: 64,
  }),
  max_clients: Value.number({
    name: i18n('Max Clients'),
    description: i18n(
      'Connections and open mining channels both count toward this limit.',
    ),
    required: false,
    default: null,
    placeholder: '512',
    integer: true,
    min: 0,
    max: 262144,
  }),
  max_channels_per_connection: Value.number({
    name: i18n('Maximum Channels per Connection'),
    description: i18n('A proxy can open a separate channel for each miner.'),
    required: false,
    default: null,
    placeholder: '64',
    integer: true,
    min: 1,
    max: 1024,
  }),
  certificate_validity_hours: Value.number({
    name: i18n('Certificate Validity (Hours)'),
    description: i18n(
      'Handshake certificates renew automatically halfway through their validity period.',
    ),
    required: false,
    default: null,
    placeholder: '24',
    integer: true,
    min: 1,
    max: 8760,
  }),
  require_address_usernames: Value.toggle({
    name: i18n('Require Bitcoin Address Usernames'),
    description: i18n(
      'Only accept a Bitcoin address for this network, optionally followed by .worker. Use with Pool Pass Full Users when serving other people’s miners.',
    ),
    default: false,
  }),
})

export const stratumV2Config = sdk.Action.withInput(
  'stratum-v2-config',
  async () => ({
    name: i18n('Stratum V2 Server Settings'),
    description: i18n(
      'Configure the SV2 listener, client limits and authentication. SV2 shares difficulty, idle timeouts and miner fingerprinting with Stratum V1.',
    ),
    warning: null,
    allowedStatuses: 'any',
    group: 'Config',
    visibility: 'enabled',
  }),
  inputSpec,
  () =>
    configJson
      .read(({ stratum_v2 }) => {
        const {
          listen_addr: _addr,
          authority_key_file: _keyFile,
          listen_port,
          ...settings
        } = stratum_v2
        return { ...settings, enabled: listen_port !== 0 }
      })
      .once(),
  ({ effects, input: { enabled, ...input } }) =>
    configJson.merge(effects, {
      stratum_v2: utils.nullToUndefined({
        ...input,
        listen_port: enabled ? stratumV2Port : 0,
      }),
    }),
)
