import { useEffect, useState } from "react";
import { getUsers, approveUser, promoteUser, demoteUser } from "../../actions/adminActions";
import { Button } from "./ui-elements";

type Profile = {
    id: string;
    email?: string;
    full_name?: string;
    approved?: boolean;
    role?: string;
    created_at?: string;
};

export default function UsersTab() {
    const [users, setUsers] = useState<Profile[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadUsers();
    }, []);

    async function loadUsers() {
        setLoading(true);
        const data = await getUsers();
        setUsers(data || []);
        setLoading(false);
    }

    async function handlePromote(id: string) {
        await promoteUser(id);
        loadUsers();
    }

    async function handleDemote(id: string) {
        await demoteUser(id);
        loadUsers();
    }

    async function handleApprove(id: string) {
        await approveUser(id);
        loadUsers();
    }

    if (loading) return <div className="p-8 text-white">Loading users...</div>;

    return (
        <section className="mb-12 scroll-mt-8">
            <h2 className="text-xl font-semibold mb-4 text-slate-200">Управление пользователями</h2>
            <div className="overflow-x-auto bg-slate-800 rounded-lg shadow-xl border border-slate-700">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-slate-700/50 text-slate-300 border-b border-slate-600">
                            <th className="p-4 font-semibold">Полное имя</th>
                            <th className="p-4 font-semibold">Роль</th>
                            <th className="p-4 font-semibold">Статус</th>
                            <th className="p-4 font-semibold">Действия</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-700">
                        {users.map(u => (
                            <tr key={u.id} className="hover:bg-slate-700/30 transition-colors">
                                <td className="p-4 font-medium">{u.full_name || "Без имени"}</td>
                                <td className="p-4">
                                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${u.role === "admin" ? "bg-purple-500/20 text-purple-300" : "bg-blue-500/20 text-blue-300"}`}>
                                        {u.role}
                                    </span>
                                </td>
                                <td className="p-4">
                                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${u.approved ? "bg-green-500/20 text-green-300" : "bg-yellow-500/20 text-yellow-300"}`}>
                                        {u.approved ? "Одобрен" : "Ожидает"}
                                    </span>
                                </td>
                                <td className="p-4 space-x-2">
                                    {!u.approved && <Button onClick={() => handleApprove(u.id)} className="px-3 py-1 bg-green-600 hover:bg-green-500 text-white rounded text-sm">Проверить</Button>}
                                    {u.role === "admin" ? (
                                        <Button
                                            onClick={() => handleDemote(u.id)}
                                            className="px-3 py-1 bg-amber-600 hover:bg-amber-500 text-white rounded text-sm"
                                            variant="outline"
                                        >
                                            Сделать посетителем
                                        </Button>
                                    ) : (
                                        <Button
                                            onClick={() => handlePromote(u.id)}
                                            className="px-3 py-1 bg-purple-600 hover:bg-purple-500 text-white rounded text-sm"
                                        >
                                            Сделать администратором
                                        </Button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {users.length === 0 && <div className="p-8 text-center text-slate-400">Пользователи не найдены.</div>}
            </div>
        </section>
    );
}
