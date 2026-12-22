import type {Gate, GateType, Pin, Wire} from '@/types/circuit'

function createPin(gateId: string, direction: 'input' | 'output'): Pin {
    return {
        id: crypto.randomUUID(),
        gateId,
        direction,
        value: false
    }
}

export function createGate(type: GateType, x: number, y: number): Gate {
    const id = crypto.randomUUID()

    let inputAmount = 2;
    if (type === 'INPUT') inputAmount = 0;
    if (type === 'NOT' || type === 'OUTPUT') inputAmount = 1;

    const inputs: Pin[] = [];
    for (let i = 0; i < inputAmount; i++) {
        inputs.push(createPin(id, 'input'));
    }

    const output: Pin | null = type === 'OUTPUT' ? null : createPin(id, 'output');

    return {
        id,
        type,
        x,
        y,
        inputs,
        output
    }
}

export function evaluateGate(gate: Gate): boolean {
    const in0 = gate.inputs[0]?.value ?? false;
    const in1 = gate.inputs[1]?.value ?? false;

    switch (gate.type) {
        case 'INPUT':
            return gate.output?.value ?? false;
        case 'AND':
            return in0 && in1;
        case 'OR':
            return in0 || in1;
        case 'NOT':
            return !in0;
        case 'OUTPUT':
            return in0;
    }
}

// updates all gates
export function simulateCircuit(gates: Gate[], wires: Wire[]): void {
    const maxPasses = gates.length + 1;

    for (let pass = 0; pass < maxPasses; pass++) {
        let anythingChanged = false;
        
        // reset all pins to false before reading input wires
        for (const gate of gates) {
            for (const pin of gate.inputs) {
                if (pin.value !== false) {
                    pin.value = false;
                }
            }
        }

        // copy signal from each wire's source pin to its target pin
        for (const wire of wires) {
            const fromGate = gates.find((g) => g.id === wire.fromGateId);
            const toGate = gates.find((g) => g.id === wire.toGateId);
            const targetPin = toGate?.inputs.find((p) => p.id === wire.toPinId);

            if (fromGate?.output && targetPin) {
                targetPin.value = targetPin.value || fromGate.output.value;
            }
        }

        for (const gate of gates) {
            if (gate.output) {
                const nextValue = evaluateGate(gate);
                if(gate.output.value !== nextValue) {
                    gate.output.value = nextValue;
                    anythingChanged = true;
                }
            }
        }

        if (!anythingChanged) break;
    }
}