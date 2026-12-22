export type GateType = 'INPUT' | 'OUTPUT' | 'AND' | 'OR' | 'NOT'

export interface Pin {
    id: string
    gateId: string
    direction: 'input' | 'output'
    value: boolean
}

export interface Gate {
    id: string
    type: GateType
    x: number
    y: number
    inputs: Pin[]
    output: Pin | null
}

export interface Wire {
    id: string
    fromGateId: string
    fromPinId: string
    toGateId: string
    toPinId: string
}

