import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

export default buildModule("TokenModule", (m) => {
  const owner = m.getAccount(0);

  const initialSupply = 1_000_000n * 10n ** 18n;

  const token = m.contract("Token", [
    "Zynthera",
    "ZYN",     
    initialSupply,
    owner,
  ]);

  return { token };
});
