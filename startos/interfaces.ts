import { configJson } from './fileModels/datum_gateway_config.json'
import { i18n } from './i18n'
import { sdk } from './sdk'
import {
  stratumHostId,
  stratumInterfaceId,
  stratumPort,
  stratumV2InterfaceId,
  stratumV2Port,
  uiHostId,
  uiInterfaceId,
  uiPort,
} from './utils'

export const setInterfaces = sdk.setupInterfaces(async ({ effects }) => {
  // UI
  const uiMulti = sdk.MultiHost.of(effects, uiHostId)
  const uiMultiOrigin = await uiMulti.bindPort(uiPort, {
    protocol: 'http',
  })
  const ui = sdk.createInterface(effects, {
    name: i18n('Web UI'),
    id: uiInterfaceId,
    description: i18n('The web interface of Datum Gateway'),
    type: 'ui',
    masked: false,
    schemeOverride: null,
    username: null,
    path: '',
    query: {},
  })
  const uiReceipt = await uiMultiOrigin.export([ui])

  // Stratum
  const stratumMulti = sdk.MultiHost.of(effects, stratumHostId)
  const stratumMultiOrigin = await stratumMulti.bindPort(stratumPort, {
    protocol: null,
    addSsl: null,
    preferredExternalPort: stratumPort,
    secure: { ssl: false },
  })
  const stratum = sdk.createInterface(effects, {
    name: i18n('Stratum Server'),
    id: stratumInterfaceId,
    description: i18n('Point your ASICs here!'),
    type: 'api',
    masked: false,
    schemeOverride: null,
    username: null,
    path: '',
    query: {},
  })
  const stratumReceipt = await stratumMultiOrigin.export([stratum])

  const sv2Port = await configJson
    .read((c) => c.stratum_v2.listen_port)
    .const(effects)
  if (sv2Port === 0) return [uiReceipt, stratumReceipt]

  const sv2Origin = await stratumMulti.bindPort(stratumV2Port, {
    protocol: null,
    addSsl: null,
    preferredExternalPort: stratumV2Port,
    secure: { ssl: false },
  })
  const sv2 = sdk.createInterface(effects, {
    name: i18n('Stratum V2 Server'),
    id: stratumV2InterfaceId,
    description: i18n('Connect Stratum V2 miners here.'),
    type: 'api',
    masked: false,
    schemeOverride: { ssl: null, noSsl: 'stratum2+tcp' },
    username: null,
    path: '',
    query: {},
  })
  return [uiReceipt, stratumReceipt, await sv2Origin.export([sv2])]
})
