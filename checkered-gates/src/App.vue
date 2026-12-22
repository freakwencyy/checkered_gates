<script setup lang="ts">
import { createGate, simulateCircuit } from '@/utils/logicEngine'

// Create two switches and an AND gate
const switchA = createGate('INPUT', 0, 0)
const switchB = createGate('INPUT', 0, 2)
const andGate = createGate('AND', 3, 1)

// Turn both switches ON
switchA.output!.value = true
switchB.output!.value = true

// Connect them with wires
const wires = [
  {
    id: 'w1',
    fromGateId: switchA.id,
    fromPinId: switchA.output!.id,
    toGateId: andGate.id,
    toPinId: andGate.inputs[0]!.id,
  },
  {
    id: 'w2',
    fromGateId: switchB.id,
    fromPinId: switchB.output!.id,
    toGateId: andGate.id,
    toPinId: andGate.inputs[1]!.id,
  },
]

simulateCircuit([switchA, switchB, andGate], wires)
console.log('AND Gate Output:', andGate.output?.value) // Should print: true
</script>

<template>
  <p>check yo logs</p>
</template>





<!-- <script setup lang="ts">
// 1. LOGIC (TypeScript)
import { ref } from 'vue'

// 'ref' makes a variable reactive: when it changes, the HTML updates automatically
const isActive = ref(false)

function toggleSwitch() {
  isActive.value = !isActive.value
}
</script>

<template>
  <button @click="toggleSwitch">
    Input State: {{ isActive ? '1 (ON)' : '0 (OFF)' }}
  </button>
</template>

<style scoped>
/* 3. STYLING (CSS) - 'scoped' means these styles ONLY apply to this component */
button {
  padding: 10px 16px;
  font-family: monospace;
  cursor: pointer;
}
</style> -->
