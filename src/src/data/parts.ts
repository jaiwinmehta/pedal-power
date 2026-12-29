export type PartId = 'pedals'|'crank'|'shaft'|'plate'|'piezo'|'wires'|'storage'
export const parts: { id: PartId; name: string; role: string; science: string; lift: number }[] = [
 { id:'pedals', name:'Pedals', role:'Take in the rider’s effort.', science:'Force on a pedal at a distance from the axle creates torque: t = F r sin q.', lift:1.3 },
 { id:'crank', name:'Crank arms', role:'Turn the leg push into rotation.', science:'A longer arm gives more torque for the same force.', lift:.9 },
 { id:'shaft', name:'Shaft and cam', role:'Press the plate once per turn.', science:'The off-centre cam converts rotation into a repeated up-and-down motion.', lift:1.6 },
 { id:'plate', name:'Pressure plate', role:'Spreads the cam’s force over the elements.', science:'Average pressure is force divided by area: P = F / A.', lift:.6 },
 { id:'piezo', name:'Piezoelectric elements', role:'Generate charge when stressed.', science:'Direct effect, ideal case: Q = d F, where d is the material’s charge coefficient and F the changing force.', lift:0 },
 { id:'wires', name:'Electrical connections', role:'Carry the output to the circuit.', science:'The output alternates as stress is applied and released, so it needs rectifying.', lift:-.4 },
 { id:'storage', name:'Rectifier and capacitor', role:'Convert to DC and store energy.', science:'Energy in a capacitor: E = ½ C V².', lift:-.8 }]
