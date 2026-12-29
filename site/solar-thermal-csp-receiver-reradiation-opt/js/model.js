export function compute({ recvTempC, concRatio, dniWm2 }) {
  const sigma = 5.670374419e-8;
  const Ta = 300; // 27 C ambient
  const Tr = Math.max(350, Number(recvTempC) + 273.15);
  const C = Math.max(10, Number(concRatio));
  const I = Math.max(200, Number(dniWm2));
  const fluxIn = C * I; // W/m2
  const reradWm2 = sigma * (Math.pow(Tr, 4) - Math.pow(Ta, 4));
  const recEff = Math.max(0, 1 - reradWm2 / fluxIn);
  const carnotEff = 1 - Ta / Tr;
  const totalEff = recEff * carnotEff;
  return { recEff, carnotEff, totalEff, reradKwM2: reradWm2 / 1000 };
}
