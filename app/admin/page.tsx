"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getUsers, approveUser, promoteUser, demoteUser } from "../actions/adminActions";
import { getRegionStats, updateRegionStats, RegionStat } from "../actions/mapActions";
import { getChartData, updateChartData, ChartData, getChartConfigs, saveChartConfig, ChartConfig } from "../actions/chartActions";
import { getDocuments, deleteDocument } from "../actions/documentActions";
import { newsData as initialNewsData, NewsItem } from "../data/newsData";

type Profile = {
  id: string;
  email?: string;
  full_name?: string;
  approved?: boolean;
  role?: string;
  created_at?: string;
};

/**
 * Official Kazakhstan regions mapping (ISO 3166-2:KZ)
 * Use these ISO codes or region names in the admin panel
 */
const KAZAKHSTAN_REGIONS: Record<string, string> = {
  "KZ10": "Abai",
  "KZ11": "Akmola",
  "KZ15": "Aktobe",
  "KZ19": "Almaty",
  "KZ23": "Atyrau",
  "KZ27": "West Kazakhstan",
  "KZ31": "Jambyl",
  "KZ33": "Jetisu",
  "KZ35": "Karaganda",
  "KZ39": "Kostanay",
  "KZ43": "Kyzylorda",
  "KZ47": "Mangystau",
  "KZ55": "Pavlodar",
  "KZ59": "North Kazakhstan",
  "KZ61": "Turkestan",
  "KZ62": "Ulytau",
  "KZ63": "East Kazakhstan",
  "KZ71": "Astana",
  "KZ75": "Almaty (city)",
  "KZ79": "Shymkent (city)"
};


// --- UI Components ---
function TabContainer({ activeTab, onTabChange, tabs, children }: { activeTab: string; onTabChange: (tab: string) => void; tabs: { id: string; label: string }[]; children: React.ReactNode }) {
  return (
    <div>
      <div className="flex space-x-1 mb-4 p-1 bg-slate-800 rounded-lg">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === tab.id ? "bg-cyan-600 text-white" : "text-slate-300 hover:bg-slate-700"
              }`}
            onClick={() => onTabChange(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div>
        {children}
      </div>
    </div>
  );
}

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`bg-slate-800 rounded-lg border border-slate-700 overflow-hidden ${className}`}>{children}</div>;
}

function CardHeader({ children }: { children: React.ReactNode }) {
  return <div className="p-6 border-b border-slate-700">{children}</div>;
}

function CardTitle({ children }: { children: React.ReactNode }) {
  return <h3 className="text-lg font-semibold text-white">{children}</h3>;
}

function CardContent({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`p-6 ${className}`}>{children}</div>;
}

function Input({ value, onChange, placeholder = "", type = "text", className = "" }: { value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; placeholder?: string; type?: string; className?: string }) {
  return (
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className={`px-3 py-2 bg-slate-800 border border-slate-700 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 ${className}`}
    />
  );
}

function Button({ children, onClick, variant = "default", className = "", disabled = false }: { children: React.ReactNode; onClick: () => void; variant?: "default" | "outline" | "destructive"; className?: string; disabled?: boolean }) {
  const base = "px-4 py-2 rounded-md font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-cyan-500";
  const variants = {
    default: "bg-cyan-600 hover:bg-cyan-700 text-white",
    outline: "border border-slate-600 hover:bg-slate-800 text-white",
    destructive: "bg-red-600 hover:bg-red-700 text-white",
  };
  return (
    <button onClick={onClick} disabled={disabled} className={`${base} ${variants[variant]} ${disabled ? "opacity-50 cursor-not-allowed" : ""} ${className}`}>
      {children}
    </button>
  );
}

// --- Main AdminPage ---
export default function AdminPage() {
  const router = useRouter();
  const [users, setUsers] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [activeTab, setActiveTab] = useState("users");

  // Map
  const [mapStats, setMapStats] = useState<RegionStat[]>([]);
  const [savingMap, setSavingMap] = useState(false);
  const [editingRegion, setEditingRegion] = useState<{ index: number; region: RegionStat } | null>(null);

  // Chart Data
  const [chartData, setChartData] = useState<ChartData>({ lineData: [], barData: [] });
  const [savingCharts, setSavingCharts] = useState(false);

  // Chart Configs
  const [chartConfigs, setChartConfigs] = useState<ChartConfig[]>([]);
  const [editingConfig, setEditingConfig] = useState<ChartConfig | null>(null);

  // Documents
  const [documents, setDocuments] = useState<any[]>([]);
  const [uploadingDoc, setUploadingDoc] = useState(false);

  // News
  const [newsItems, setNewsItems] = useState<NewsItem[]>([]);
  const [editingNews, setEditingNews] = useState<NewsItem | null>(null);
  const [isAddingNews, setIsAddingNews] = useState(false);
  const [newsForm, setNewsForm] = useState({ title: "", description: "", image_url: "" });
  const [uploadingNewsImage, setUploadingNewsImage] = useState(false);
  const [newsImagePreview, setNewsImagePreview] = useState<string | null>(null);
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({});

  // Toggle group expansion
  const toggleGroup = (groupName: string) => {
    setExpandedGroups(prev => ({
      ...prev,
      [groupName]: !prev[groupName]
    }));
  };

  useEffect(() => {
    loadUsers();
    loadMapData();
    loadChartData();
    loadChartConfigs();
    loadDocuments();
    loadNews();
  }, []);

  // --- Users ---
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

  // --- Map ---
  async function loadMapData() {
    const data = await getRegionStats();

    // If no data exists, create default entries for all Kazakhstan regions
    if (!data || data.length === 0) {
      const defaultRegions = Object.keys(KAZAKHSTAN_REGIONS).map(isoCode => ({
        region: isoCode,
        value: 0,
        description: ""
      }));
      setMapStats(defaultRegions);
    } else {
      // Ensure all regions are present, add missing ones
      const existingRegions = new Set(data.map(d => d.region));
      const missingRegions = Object.keys(KAZAKHSTAN_REGIONS)
        .filter(code => !existingRegions.has(code))
        .map(code => ({
          region: code,
          value: 0,
          description: ""
        }));

      setMapStats([...data, ...missingRegions]);
    }
  }
  function handleMapStatChange(index: number, field: keyof RegionStat, value: string | number) {
    const newStats = [...mapStats];
    newStats[index] = { ...newStats[index], [field]: value };
    setMapStats(newStats);
  }
  function addMapRow() {
    setMapStats([...mapStats, { region: "", value: 0, description: "" }]);
  }
  function removeMapRow(index: number) {
    setMapStats(mapStats.filter((_, i) => i !== index));
  }
  async function saveMapData() {
    setSavingMap(true);
    const validStats = mapStats.filter(s => s.region.trim() !== "");
    const result = await updateRegionStats(validStats);
    alert(result.success ? "Map data saved!" : "Failed to save map data.");
    setSavingMap(false);
    loadMapData();
  }

  async function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const XLSX = await import("xlsx");
      const reader = new FileReader();
      reader.onload = async (evt) => {
        const bstr = evt.target?.result;
        if (typeof bstr !== "string") return;
        const wb = XLSX.read(bstr, { type: "binary" });
        const ws = wb.Sheets[wb.SheetNames[0]];
        const data = XLSX.utils.sheet_to_json(ws) as any[];
        const formatted = data
          .map(row => ({ region: row.Region || "", value: Number(row.Value || 0), description: row.Description || "" }))
          .filter(d => d.region.trim() !== "");
        if (formatted.length) {
          const res = await updateRegionStats(formatted);
          alert(res.success ? "Map data updated!" : "Failed to update map data.");
          loadMapData();
        } else {
          alert("No valid rows found. Columns: Region, Value, Description");
        }
        setUploading(false);
      };
      reader.readAsBinaryString(file);
    } catch (error) {
      console.error(error);
      alert("Error processing file");
      setUploading(false);
    }
  }

  // --- Chart Data ---
  async function loadChartData() {
    const data = await getChartData();
    setChartData(data);
  }
  function handleChartDataChange(type: "line" | "bar", index: number, field: "name" | "value", value: string | number) {
    const key = type === "line" ? "lineData" : "barData";
    const newData = { ...chartData };
    newData[key] = [...newData[key]];
    newData[key][index] = { ...newData[key][index], [field]: field === "value" ? Number(value) : value };
    setChartData(newData);
  }
  function addChartRow(type: "line" | "bar") {
    const key = type === "line" ? "lineData" : "barData";
    const newData = { ...chartData };
    newData[key] = [...newData[key], { name: "", value: 0 }];
    setChartData(newData);
  }
  function removeChartRow(type: "line" | "bar", index: number) {
    const key = type === "line" ? "lineData" : "barData";
    const newData = { ...chartData };
    newData[key] = newData[key].filter((_, i) => i !== index);
    setChartData(newData);
  }
  async function saveChartData() {
    setSavingCharts(true);
    const res = await updateChartData(chartData);
    alert(res.success ? "Chart data saved!" : "Failed to save chart data");
    setSavingCharts(false);
    loadChartData();
  }

  // --- Chart Configs ---
  async function loadChartConfigs() {
    try {
      console.log('Loading chart configs...');
      const configs = await getChartConfigs();
      console.log('Fetched chart configs:', configs);
      setChartConfigs(configs);

      // If no configs exist, create default ones
      if (configs.length === 0) {
        console.log('No chart configs found, creating default configs...');
        const defaultConfigs = [
          {
            chart_type: 'line',
            display_name: 'Line Chart',
            description: 'Default line chart configuration',
            website_name: 'Admin Dashboard',
            website_logo_url: '/logo.png'
          },
          {
            chart_type: 'bar',
            display_name: 'Bar Chart',
            description: 'Default bar chart configuration',
            website_name: 'Admin Dashboard',
            website_logo_url: '/logo.png'
          }
        ];

        // Save default configs
        for (const config of defaultConfigs) {
          await saveChartConfig(config);
        }

        // Reload configs after saving
        const updatedConfigs = await getChartConfigs();
        setChartConfigs(updatedConfigs);
      }
    } catch (error) {
      console.error('Error loading chart configs:', error);
      // Set empty array to prevent UI errors
      setChartConfigs([]);
    }
  }
  async function handleSaveConfig() {
    if (!editingConfig) return;
    const saved = await saveChartConfig(editingConfig);
    if (saved) {
      setChartConfigs(prev => prev.some(c => c.chart_type === saved.chart_type) ? prev.map(c => c.chart_type === saved.chart_type ? saved : c) : [...prev, saved]);
      setEditingConfig(null);
    }
  }

  // --- Documents ---
  async function loadDocuments() {
    const docs = await getDocuments();
    setDocuments(docs);
  }

  async function handleDocumentUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingDoc(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/documents/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (data.success) {
        alert(`Document processed! ${data.chunksProcessed} chunks created.`);
        loadDocuments();
      } else {
        alert("Upload failed: " + data.error);
      }
    } catch (error) {
      console.error(error);
      alert("Error uploading document");
    } finally {
      setUploadingDoc(false);
    }
  }

  async function handleDeleteDocument(id: number) {
    if (!confirm("Are you sure you want to delete this document?")) return;
    const res = await deleteDocument(id);
    if (res.success) {
      loadDocuments();
    } else {
      alert("Failed to delete document");
    }
  }

  // --- News ---
  async function loadNews() {
    setNewsItems([...initialNewsData]);
  }

  function handleNewsChange(index: number, field: keyof NewsItem, value: string) {
    const newItems = [...newsItems];
    newItems[index] = { ...newItems[index], [field]: value };
    setNewsItems(newItems);
  }

  function saveNewsToFile() {
    // Generate the TypeScript file content
    const fileContent = `export type NewsItem = {
    id: number;
    title: string;
    description: string;
    image_url: string;
};

// Hardcoded news data - edit these directly to change news content
export const newsData: NewsItem[] = [
${newsItems.map(item => `    {
        id: ${item.id},
        title: "${item.title.replace(/"/g, '\\"')}",
        description: "${item.description.replace(/"/g, '\\"')}",
        image_url: "${item.image_url}"
    }`).join(',\n')}
];

// Helper function to get all news
export function getNewsData(): NewsItem[] {
    return newsData;
}

// Helper function to get latest N news items
export function getLatestNews(limit: number = 3): NewsItem[] {
    return newsData.slice(0, limit);
}
`;

    // Create a blob and download
    const blob = new Blob([fileContent], { type: 'text/typescript' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'newsData.ts';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    alert('Файл newsData.ts скачан! Замените файл app/data/newsData.ts и перезапустите сервер.');
  }

  if (loading) return <div className="p-8 text-white">Loading...</div>;

  return (
    <div className="container mx-auto p-4">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Панель администратора</h1>
        <button
          onClick={() => router.push("/")}
          className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-md border border-slate-700 transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
          </svg>
          На главную
        </button>
      </div>

      <TabContainer
        activeTab={activeTab}
        onTabChange={setActiveTab}
        tabs={[
          { id: "users", label: "Пользователи" },
          { id: "map", label: "Данные карты" },
          { id: "chart-data", label: "Данные графиков" },
          { id: "chart-configs", label: "Настройки графиков" },
          { id: "documents", label: "Документы" },
          { id: "news", label: "Новости" },
        ]}
      >
        {/* Users Tab */}
        {activeTab === "users" && (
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
        )}

        {/* Map Tab */}
        {activeTab === "map" && (
          <section className="mb-8 p-6 bg-slate-800 rounded-lg border border-slate-700">
            <h2 className="text-xl font-semibold mb-4 text-cyan-300">Обновление данных карты</h2>

            {/* Regions Reference List */}
            <div className="mb-6 p-4 bg-slate-900/50 rounded-lg border border-slate-700">
              <h3 className="text-sm font-semibold text-slate-300 mb-3">📍 Официальные регионы Казахстана (ISO 3166-2:KZ)</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
                {Object.entries(KAZAKHSTAN_REGIONS).map(([code, name]) => (
                  <div
                    key={code}
                    className="flex items-center gap-2 px-3 py-2 rounded-md text-sm bg-slate-800 text-slate-300 border border-slate-700"
                  >
                    <span className="text-cyan-400 font-mono text-xs">{code}</span>
                    <span className="truncate">{name}</span>
                  </div>
                ))}
              </div>
              <p className="text-xs text-slate-500 mt-3">
                💡 Используйте только эти официальные названия регионов или ISO коды.
              </p>
            </div>

            <input type="file" accept=".xlsx,.xls,.csv" onChange={handleFileUpload} disabled={uploading} className="mb-4 block w-full text-sm text-slate-300 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-cyan-900/30 file:text-cyan-300 hover:file:bg-cyan-900/50 cursor-pointer" />
            {uploading && <span className="text-cyan-400 animate-pulse">Загрузка...</span>}

            <div className="overflow-x-auto border border-slate-700 rounded-lg mt-4">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-700/50 text-slate-300 border-b border-slate-600">
                    <th className="p-3">Регион</th>
                    <th className="p-3">Значение</th>
                    <th className="p-3">Описание</th>
                    <th className="p-3 w-32">Действия</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-700">
                  {mapStats.map((stat, index) => (
                    <tr key={index} className="hover:bg-slate-700/30">
                      <td className="p-2">
                        <select
                          value={stat.region}
                          onChange={e => handleMapStatChange(index, "region", e.target.value)}
                          className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
                        >
                          <option value="">Выберите регион...</option>
                          {Object.entries(KAZAKHSTAN_REGIONS).map(([code, name]) => (
                            <option key={code} value={code}>
                              {code} - {name}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="p-2"><Input type="number" value={String(stat.value)} onChange={e => handleMapStatChange(index, "value", Number(e.target.value))} /></td>
                      <td className="p-2">
                        <div className="truncate max-w-xs" title={stat.description || ""}>
                          {stat.description || "—"}
                        </div>
                      </td>
                      <td className="p-2 text-center space-x-1">
                        <Button
                          onClick={() => setEditingRegion({ index, region: { ...stat } })}
                          className="px-2 py-1 text-xs bg-blue-600 hover:bg-blue-500"
                        >
                          ✏️ Изменить
                        </Button>
                        <Button variant="destructive" onClick={() => removeMapRow(index)} className="px-2 py-1 text-xs">✕</Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex gap-2 mt-3">
              <Button onClick={addMapRow} variant="outline" className="text-sm">+ Добавить строку</Button>
              <Button
                onClick={() => {
                  const allRegions = Object.keys(KAZAKHSTAN_REGIONS).map(isoCode => ({
                    region: isoCode,
                    value: 0,
                    description: ""
                  }));
                  setMapStats(allRegions);
                }}
                variant="outline"
                className="text-sm"
              >
                🔄 Сбросить на все регионы
              </Button>
              <Button onClick={saveMapData} disabled={savingMap}>{savingMap ? "Сохранение..." : "Сохранить изменения"}</Button>
            </div>

            {/* Edit Region Modal */}
            {editingRegion && (
              <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
                <div className="bg-slate-800 rounded-lg border border-slate-700 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                  <div className="p-6 border-b border-slate-700">
                    <h3 className="text-xl font-semibold text-white">Редактировать регион</h3>
                  </div>
                  <div className="p-6 space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">Название региона</label>
                      <select
                        value={editingRegion.region.region}
                        onChange={e => setEditingRegion({ ...editingRegion, region: { ...editingRegion.region, region: e.target.value } })}
                        className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
                      >
                        <option value="">Выберите регион...</option>
                        {Object.entries(KAZAKHSTAN_REGIONS).map(([code, name]) => (
                          <option key={code} value={code}>
                            {code} - {name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">Значение</label>
                      <Input
                        type="number"
                        value={String(editingRegion.region.value)}
                        onChange={e => setEditingRegion({ ...editingRegion, region: { ...editingRegion.region, value: Number(e.target.value) } })}
                        placeholder="Введите значение"
                        className="w-full"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">Описание</label>
                      <textarea
                        value={editingRegion.region.description || ""}
                        onChange={e => setEditingRegion({ ...editingRegion, region: { ...editingRegion.region, description: e.target.value } })}
                        placeholder="Введите подробное описание региона"
                        rows={6}
                        className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 resize-y"
                      />
                    </div>
                  </div>
                  <div className="p-6 border-t border-slate-700 flex justify-end space-x-2">
                    <Button
                      variant="outline"
                      onClick={() => setEditingRegion(null)}
                    >
                      Отмена
                    </Button>
                    <Button
                      onClick={() => {
                        if (editingRegion) {
                          const newStats = [...mapStats];
                          newStats[editingRegion.index] = editingRegion.region;
                          setMapStats(newStats);
                          setEditingRegion(null);
                        }
                      }}
                    >
                      Сохранить
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </section>
        )}

        {/* Chart Data Tab */}
        {activeTab === "chart-data" && (
          <section className="mb-8 p-6 bg-slate-800 rounded-lg border border-slate-700">
            <h2 className="text-xl font-semibold mb-4 text-cyan-300">Редактор данных графиков</h2>

            {["line", "bar"].map(type => {
              const data = type === "line" ? chartData.lineData : chartData.barData;
              return (
                <div key={type} className="mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="text-lg font-medium text-slate-200">Данные {type === "line" ? "линейного" : "столбчатого"} графика</h3>
                    <Button onClick={() => addChartRow(type as "line" | "bar")} className="px-3 py-1 text-sm">+ Добавить строку</Button>
                  </div>
                  <div className="overflow-x-auto border border-slate-700 rounded-lg">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-700/50 text-slate-300 border-b border-slate-600">
                          <th className="p-3">Метка</th>
                          <th className="p-3">Значение</th>
                          <th className="p-3 w-10"></th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-700">
                        {data.map((item, index) => (
                          <tr key={`${type}-${index}`} className="hover:bg-slate-700/30">
                            <td className="p-2"><Input value={item.name} onChange={e => handleChartDataChange(type as "line" | "bar", index, "name", e.target.value)} /></td>
                            <td className="p-2"><Input type="number" value={String(item.value)} onChange={e => handleChartDataChange(type as "line" | "bar", index, "value", Number(e.target.value))} /></td>
                            <td className="p-2 text-center"><Button variant="destructive" onClick={() => removeChartRow(type as "line" | "bar", index)}>✕</Button></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              );
            })}
            <Button onClick={saveChartData} disabled={savingCharts}>{savingCharts ? "Сохранение..." : "Сохранить изменения"}</Button>
          </section>
        )}

        {/* Chart Configs Tab */}
        {activeTab === "chart-configs" && (
          <section className="mb-8 p-6 bg-slate-800 rounded-lg border border-slate-700">
            <h2 className="text-xl font-semibold mb-4 text-cyan-300">Настройки графиков</h2>
            <div className="space-y-3">
              {chartConfigs.map(config => (
                <Card key={config.chart_type}>
                  <CardHeader>
                    <CardTitle>{config.chart_type}</CardTitle>
                    <Button onClick={() => setEditingConfig(config)}>Редактировать</Button>
                  </CardHeader>
                  <CardContent>
                    <pre className="text-sm text-slate-300">{JSON.stringify(config, null, 2)}</pre>
                  </CardContent>
                </Card>
              ))}
              {editingConfig && (
                <div className="p-4 mt-4 bg-slate-700 rounded">
                  <h3 className="text-lg font-medium text-white">Редактировать {editingConfig.chart_type}</h3>
                  <div className="space-y-4 mt-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-1">Отображаемое имя</label>
                      <Input
                        value={editingConfig.display_name}
                        onChange={e => setEditingConfig({ ...editingConfig, display_name: e.target.value })}
                        placeholder="Название графика"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-1">Описание</label>
                      <Input
                        value={editingConfig.description || ""}
                        onChange={e => setEditingConfig({ ...editingConfig, description: e.target.value })}
                        placeholder="Описание графика"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-1">Название сайта</label>
                      <Input
                        value={editingConfig.website_name || ""}
                        onChange={e => setEditingConfig({ ...editingConfig, website_name: e.target.value })}
                        placeholder="Название сайта"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-1">URL логотипа сайта</label>
                      <Input
                        value={editingConfig.website_logo_url || ""}
                        onChange={e => setEditingConfig({ ...editingConfig, website_logo_url: e.target.value })}
                        placeholder="/logo.png"
                      />
                    </div>
                  </div>
                  <div className="mt-2 flex space-x-2">
                    <Button onClick={handleSaveConfig}>Сохранить</Button>
                    <Button variant="destructive" onClick={() => setEditingConfig(null)}>Отмена</Button>
                  </div>
                </div>
              )}
            </div>
          </section>
        )}

        {/* Documents Tab */}
        {activeTab === "documents" && (
          <section className="mb-8 p-6 bg-slate-800 rounded-lg border border-slate-700">
            <h2 className="text-xl font-semibold mb-4 text-cyan-300">Управление документами</h2>

            <div className="mb-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Загрузить документ (PDF, DOCX, TXT)</label>
                <input
                  type="file"
                  accept=".pdf,.docx,.txt"
                  onChange={handleDocumentUpload}
                  disabled={uploadingDoc}
                  className="block w-full text-sm text-slate-300 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-cyan-900/30 file:text-cyan-300 hover:file:bg-cyan-900/50 cursor-pointer"
                />
                {uploadingDoc && <p className="mt-2 text-cyan-400 animate-pulse">Обработка документа... Это может занять некоторое время.</p>}
              </div>

              {/* Collapsible Document Groups */}
              <div className="mt-4 space-y-2">
                {Object.entries(
                  documents.reduce<Record<string, any[]>>((acc, doc) => {
                    const baseName = doc.filename.replace(/\.[^/.]+$/, "");
                    if (!acc[baseName]) acc[baseName] = [];
                    acc[baseName].push(doc);
                    return acc;
                  }, {})
                ).map(([groupName, groupDocs]) => (
                  <div key={groupName} className="border border-slate-700 rounded-md overflow-hidden">
                    <button
                      onClick={() => toggleGroup(groupName)}
                      className="w-full p-3 text-left bg-slate-800 hover:bg-slate-700 flex justify-between items-center"
                    >
                      <span>{groupName}</span>
                      <span className="text-slate-400 text-sm">
                        {expandedGroups[groupName] ? '▼' : '▶'} {groupDocs.length} file{groupDocs.length !== 1 ? 's' : ''}
                      </span>
                    </button>
                    {expandedGroups[groupName] && (
                      <div className="bg-slate-800/50 p-2 space-y-1">
                        {groupDocs.map(doc => (
                          <div key={doc.id} className="px-3 py-2 bg-slate-700/50 rounded flex justify-between items-center">
                            <span>{doc.filename}</span>
                            <button
                              onClick={() => handleDeleteDocument(doc.id)}
                              className="text-red-400 hover:text-red-300 text-sm"
                            >
                              Удалить
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto border border-slate-700 rounded-lg">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-700/50 text-slate-300 border-b border-slate-600">
                    <th className="p-3">Имя файла</th>
                    <th className="p-3">Тип</th>
                    <th className="p-3">ID</th>
                    <th className="p-3 w-10"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-700">
                  {documents.map((doc) => (
                    <tr key={doc.id} className="hover:bg-slate-700/30">
                      <td className="p-3 text-slate-200">{doc.filename}</td>
                      <td className="p-3 text-slate-400 text-sm">{doc.type}</td>
                      <td className="p-3 text-slate-400 text-sm">{doc.id}</td>
                      <td className="p-3 text-center">
                        <Button variant="destructive" onClick={() => handleDeleteDocument(doc.id)} className="px-2 py-1 text-xs">Удалить</Button>
                      </td>
                    </tr>
                  ))}
                  {documents.length === 0 && (
                    <tr>
                      <td colSpan={4} className="p-4 text-center text-slate-500">Документы еще не загружены.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* News Tab */}
        {activeTab === "news" && (
          <section className="mb-8 p-6 bg-slate-800 rounded-lg border border-slate-700">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-cyan-300">Управление новостями</h2>
              <Button onClick={saveNewsToFile} className="px-4 py-2 bg-green-600 hover:bg-green-500">
                💾 Сохранить изменения
              </Button>
            </div>

            <div className="mb-4 p-4 bg-blue-900/20 border border-blue-500/30 rounded-lg">
              <p className="text-sm text-blue-300">
                ℹ️ <strong>Инструкция:</strong> Отредактируйте новости ниже, затем нажмите "Сохранить изменения".
                Файл newsData.ts будет скачан. Замените файл <code className="bg-slate-900 px-1 rounded">app/data/newsData.ts</code> и перезапустите сервер.
              </p>
            </div>

            {/* News Editor */}
            <div className="space-y-6">
              {newsItems.map((news, index) => (
                <div
                  key={news.id}
                  className="bg-slate-900 rounded-lg p-6 border border-slate-700"
                >
                  <div className="flex items-start gap-4">
                    {/* Preview */}
                    <div className="flex-shrink-0">
                      <div className="w-32 h-32 rounded-lg overflow-hidden border border-slate-700">
                        <img
                          src={news.image_url}
                          alt={news.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <p className="text-xs text-slate-500 mt-2">ID: {news.id}</p>
                    </div>

                    {/* Form Fields */}
                    <div className="flex-1 space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                          Заголовок
                        </label>
                        <Input
                          value={news.title}
                          onChange={(e) => handleNewsChange(index, 'title', e.target.value)}
                          className="w-full"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                          Описание
                        </label>
                        <textarea
                          value={news.description}
                          onChange={(e) => handleNewsChange(index, 'description', e.target.value)}
                          rows={3}
                          className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 resize-y"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                          URL изображения
                        </label>
                        <Input
                          value={news.image_url}
                          onChange={(e) => handleNewsChange(index, 'image_url', e.target.value)}
                          placeholder="/news/news1.jpg"
                          className="w-full"
                        />
                        <p className="text-xs text-slate-500 mt-1">
                          Поместите изображения в папку <code className="bg-slate-800 px-1 rounded">public/news/</code>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex justify-end">
              <Button onClick={saveNewsToFile} className="px-6 py-2 bg-green-600 hover:bg-green-500">
                💾 Сохранить все изменения
              </Button>
            </div>
          </section>
        )}
      </TabContainer>
    </div>
  );
}
