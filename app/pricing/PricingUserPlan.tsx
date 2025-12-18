
import { FaCheck, FaTimes } from "react-icons/fa";

export default function PricingGuideTable() {
  const features = [
    { label: "Standard license", subscription: true, ondemand: true },
    { label: "Enhanced license", subscription: false, ondemand: true },
    { label: "Coverage for 1 user", subscription: true, ondemand: true },
    { label: "Autorenewal with easy opt-out", subscription: true, ondemand: true },
    { label: "Includes Editor", subscription: true, ondemand: true },
  ];

  const Icon = ({ ok }: { ok: boolean }) => (
    <span
      className={`flex h-7 w-7 items-center justify-center rounded-full border
        ${ok ? "border-green-500 text-green-500" : "border-red-500 text-red-500"}`}
    >
      {ok ? <FaCheck size={16} /> : <FaTimes size={16} />}
    </span>
  );

  return (
    <section className="px-[20px] md:px-[40px] md:px-[80px] mb-10">
      {/* TITLE */}
      <h3 className="text-center text-2xl font-medium">
        A simple guide to our single user plans
      </h3>

      {/* TABLE */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="py-6 text-left font-normal"></th>
              <th className="py-6 text-center text-red-600 font-medium tracking-wide">
                SUBSCRIPTION
              </th>
              <th className="py-6 text-center text-red-600 font-medium tracking-wide">
                ON-DEMAND PACKS
              </th>
            </tr>
          </thead>

          <tbody>
            {features.map((item) => (
              <tr
                key={item.label}
                className="border-b border-gray-200  last:border-b-0 hover:bg-yellow-50"
              >
                <td className="px-2 py-6 text-gray-800">
                  {item.label}
                </td>
                <td className="py-6">
                  <div className="flex justify-center">
                    <Icon ok={item.subscription} />
                  </div>
                </td>
                <td className="py-6">
                  <div className="flex justify-center">
                    <Icon ok={item.ondemand} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
