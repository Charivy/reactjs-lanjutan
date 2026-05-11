import { useEffect, useState } from "react";
import { getBooks } from "../../_services/books";
import { getAuthors } from "../../_services/authors";
import { getGenres } from "../../_services/genres";
import { getTransactions } from "../../_services/transactions";

export default function Dashboard() {
    const [stats, setStats] = useState({
        books: 0,
        authors: 0,
        genres: 0,
        transactions: 0
    });
    const [recentLogs, setRecentLogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [allBooks, setAllBooks] = useState([]);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const [books, authors, genres, transactions] = await Promise.all([
                    getBooks(),
                    getAuthors(),
                    getGenres(),
                    getTransactions()
                ]);

                setAllBooks(books);

                setStats({
                    books: books.length,
                    authors: authors.length,
                    genres: genres.length,
                    transactions: transactions.length
                });

                const sortedLogs = [...transactions]
                    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
                    .slice(0, 5); 
                
                setRecentLogs(sortedLogs);
            } catch (error) {
                console.error("Gagal memuat dashboard", error);
            } finally {
                setLoading(false);
            }
        };
        fetchDashboardData();
    }, []);

    const statCards = [
        { label: "Total Buku", value: stats.books, color: "text-blue-400", bg: "bg-blue-500/10", icon: "📚" },
        { label: "Penulis", value: stats.authors, color: "text-emerald-400", bg: "bg-emerald-500/10", icon: "✍️" },
        { label: "Genre", value: stats.genres, color: "text-purple-400", bg: "bg-purple-500/10", icon: "🏷️" },
        { label: "Transaksi", value: stats.transactions, color: "text-amber-400", bg: "bg-amber-500/10", icon: "💰" },
    ];

    const getBookTitle = (bookId) => {
        const book = allBooks.find((b) => b.id === bookId);
        return book ? book.title : `Buku #${bookId}`;
    };

    return (
        <div className="flex flex-col min-h-screen p-6 bg-slate-900 text-slate-200">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-white">Dashboard Overview</h1>
                <p className="text-slate-400 text-sm">Monitoring performa sistem Booksales secara real-time.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {statCards.map((card, index) => (
                    <div key={index} className="bg-slate-800 p-6 rounded-2xl shadow-xl border border-slate-700 flex items-center justify-between">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">{card.label}</p>
                            <h3 className="text-3xl font-black text-white mt-1">{card.value}</h3>
                        </div>
                        <div className={`${card.bg} ${card.color} p-4 rounded-xl text-2xl`}>
                            {card.icon}
                        </div>
                    </div>
                ))}
            </div>

            <div className="flex-grow bg-slate-800 rounded-2xl border border-slate-700 shadow-xl overflow-hidden mb-4 flex flex-col">
                <div className="p-6 border-b border-slate-700 flex justify-between items-center bg-slate-800/50">
                    <h2 className="text-lg font-bold text-white flex items-center">
                        <span className="mr-3 text-indigo-400">🕒</span> Recent Transactions
                    </h2>
                    <button
                      className="text-xs font-bold text-indigo-400 hover:text-indigo-300 transition uppercase tracking-widest">
                        View All
                    </button>
                </div>
                
                <div className="overflow-y-auto flex-grow">
                    {loading ? (
                        <div className="p-20 text-center text-slate-500 animate-pulse">Menghubungkan ke database...</div>
                    ) : recentLogs.length > 0 ? (
                        <div className="divide-y divide-slate-700">
                            {recentLogs.map((log) => (
                                <div key={log.id} className="p-5 hover:bg-slate-700/40 transition flex justify-between items-center group">
                                    <div className="flex items-center space-x-4">
                                        <div className="w-12 h-12 rounded-xl bg-slate-900 flex items-center justify-center text-indigo-400 font-mono text-xs border border-slate-700 group-hover:border-indigo-500/50 transition">
                                            #{String(log.id).padStart(3, '0')}
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-slate-200">Pembelian Buku {getBookTitle(log.book_id)}</p>
                                            <p className="text-[10px] text-slate-500 font-medium">
                                                {new Date(log.created_at).toLocaleString('id-ID')}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm font-black text-white">
                                            Rp {new Intl.NumberFormat('id-ID').format(log.total_amount)}
                                        </p>
                                        <span className="inline-block mt-1 text-[9px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold uppercase tracking-tighter">
                                            Completed
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="p-20 text-center flex flex-col items-center">
                            <span className="text-4xl mb-4 opacity-20">📭</span>
                            <p className="text-slate-500 italic text-sm">Belum ada transaksi terekam hari ini.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}