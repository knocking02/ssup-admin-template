import FundApplication01 from "./FundApplication01";
import FundApplication02 from "./FundApplication02";
import FundApplication03 from "./FundApplication03";

export default function FundApplication() {
  return (
    <div>
      <FundApplication01 />
      <div style={{ height: 15 }}></div>
      <FundApplication02 />
      <div style={{ height: 15 }}></div>
      <FundApplication03 />
    </div>
  );
}
