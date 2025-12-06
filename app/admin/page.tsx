"use client";

import { useState } from "react";
import AdminSidebar from "./components/AdminSidebar";
import AdminHeader from "./components/AdminHeader";
import UsersTab from "./components/UsersTab";
import MapTab from "./components/MapTab";
import ChartDataTab from "./components/ChartDataTab";
import ChartConfigsTab from "./components/ChartConfigsTab";
import DocumentsTab from "./components/DocumentsTab";
import NewsTab from "./components/NewsTab";

// --- Main AdminPage ---
export default function AdminPage() {
  const [activeTab, setActiveTab] = useState("users");

  return (
    <div className="flex h-screen bg-slate-950 text-slate-200 font-sans overflow-hidden">
      <AdminSidebar activeTab={activeTab} onTabChange={setActiveTab} />

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <AdminHeader />

        <main className="flex-1 overflow-y-auto p-6 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
          <div className="max-w-7xl mx-auto">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-white">
                {activeTab === "users" && "Управление пользователями"}
                {activeTab === "map" && "Данные карты"}
                {activeTab === "chart-data" && "Данные графиков"}
                {activeTab === "chart-configs" && "Настройки графиков"}
                {activeTab === "documents" && "Документы"}
                {activeTab === "news" && "Новости"}
              </h1>
              <p className="text-slate-400 text-sm mt-1">
                {activeTab === "users" && "Просмотр и управление пользователями системы"}
                {activeTab === "map" && "Редактирование регионов и статистики карты"}
                {activeTab === "chart-data" && "Управление данными для графиков"}
                {activeTab === "chart-configs" && "Настройка внешнего вида графиков"}
                {activeTab === "documents" && "Загрузка и управление документами"}
                {activeTab === "news" && "Публикация и редактирование новостей"}
              </p>
            </div>

            <div className="bg-slate-900 rounded-xl border border-slate-800 shadow-xl overflow-hidden min-h-[500px]">
              <div className="p-6">
                {/* Users Tab */}
                {activeTab === "users" && <UsersTab />}

                {/* Map Tab */}
                {activeTab === "map" && <MapTab />}

                {/* Chart Data Tab */}
                {activeTab === "chart-data" && <ChartDataTab />}

                {/* Chart Configs Tab */}
                {activeTab === "chart-configs" && <ChartConfigsTab />}

                {/* Documents Tab */}
                {activeTab === "documents" && <DocumentsTab />}

                {/* News Tab */}
                {activeTab === "news" && <NewsTab />}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
