import { useEffect, useState } from "react";
import { getTransactions } from "../../../_services/transactions";

export default function AdminTransactions() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const data = await getTransactions();
        setTransactions(data);
      } catch (error) {
        console.error("Gagal memuat data transaksi:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchTransactions();
  }, []);

  return (
    <div className="flex flex-col min-h-screen p-6 bg-slate-900">
      {/* Header Area */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">Transaction History</h1>
        <p className="text-sm text-slate-400">Monitoring riwayat pembelian buku secara real-time.</p>
      </div>

      {/* Konten Utama Tabel - Dark Version */}
      <div className="flex-grow bg-slate-800 rounded-2xl shadow-xl border border-slate-700 overflow-hidden mb-4">
        <div className="overflow-x-auto h-full">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-400 uppercase bg-slate-800/50 border-b border-slate-700">
              <tr>
                <th className="px-6 py-5 font-semibold">Order Number</th>
                <th className="px-6 py-5 font-semibold">Customer Name</th>
                <th className="px-6 py-5 font-semibold">Total Amount</th>
                <th className="px-6 py-5 font-semibold">Transaction Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700">
              {loading ? (
                <tr>
                  <td colSpan="4" className="px-6 py-20 text-center text-slate-500">
                    <div className="flex justify-center items-center space-x-2">
                       <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce"></div>
                       <span>Memproses data...</span>
                    </div>
                  </td>
                </tr>
              ) : transactions.length > 0 ? (
                transactions.map((trx) => (
                  <tr key={trx.id} className="hover:bg-slate-700/40 transition-colors">
                    <td className="px-6 py-4 font-mono font-medium text-indigo-400">
                      #{String(trx.id).padStart(5, '0')}
                    </td>
                    <td className="px-6 py-4 text-slate-300 font-medium">
                      {trx.user?.name || "Customer"}
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-white font-bold bg-indigo-500/10 px-3 py-1.5 rounded-lg border border-indigo-500/20">
                        Rp {new Intl.NumberFormat('id-ID').format(trx.total_amount || 0)}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-400">
                      {new Date(trx.created_at).toLocaleString('id-ID', {
                        dateStyle: 'medium',
                        timeStyle: 'short'
                      })}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="px-6 py-20 text-center text-slate-500 italic">
                    Belum ada riwayat transaksi yang tercatat.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}