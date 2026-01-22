// src/App.jsx
import React from 'react';
import TodoList from './components/TodoList'; // Komponen ASLI kamu (JANGAN DIUBAH)
import { HeaderNav, MusicWidget, CalendarWidget, SmartWidget } from './components/Widgets';
import './App.css';

function App() {
  return (
    <div className="container-fluid">
      
      {/* HEADER: Judul Besar */}
      <div className="row">
        <div className="col-12 text-center dashboard-header">
          <h1 className="display-4 fw-bold text-white mb-2">Life Planner</h1>
          <p className="text-secondary">Organize your life, clear your mind.</p>
        </div>
      </div>

      {/* NAV CARDS (Gambar) */}
      <HeaderNav />

      {/* --- GRID KONTEN UTAMA --- */}
      <div className="row">
        
        {/* KOLOM KIRI: Todo List Asli Kamu */}
        <div className="col-xl-8 col-lg-7 mb-4">
          <div className="widget-box p-4 h-100">
            <h6 className="section-title">Overview (Main Tasks)</h6> 
            {/* Kita bungkus TodoList ini supaya stylingnya ikut tema */}
            <TodoList /> 
          </div>
        </div>

        {/* KOLOM KANAN: Music & Calendar */}
        <div className="col-xl-4 col-lg-5">
          <MusicWidget />
          <div style={{ height: '300px' }}> {/* Batasi tinggi kalender */}
            <CalendarWidget />
          </div>
        </div>
      </div>

      {/* --- GRID BAWAH (Widget Pintar) --- */}
      <div className="row mt-2 pb-5">
        <div className="col-md-3 col-sm-6 mb-3">
          <SmartWidget 
            title="Habit Tracker" 
            storageKey="habitData"
            items={["Morning Jog", "Read Book", "Drink 2L Water"]} 
            color="#f59e0b" // Orange
            initialItems={["Morning Jog", "Read Book", "Drink 2L Water"]} 
          />
        </div>
        <div className="col-md-3 col-sm-6 mb-3">
          <SmartWidget 
            title="Meal Planner" 
            storageKey="mealData"
            initialItems={["Oatmeal", "Chicken Salad", "Fruit Snack"]} 
            color="#10b981" // Green
          />
        </div>
        <div className="col-md-3 col-sm-6 mb-3">
          <SmartWidget 
            title="Shopping List" 
            storageKey="shopData"
            initialItems={["Milk", "Coffee Beans", "Eggs"]} 
            color="#3b82f6" // Blue
          />
        </div>
        <div className="col-md-3 col-sm-6 mb-3">
          <SmartWidget 
            title="Finance Goals" 
            storageKey="financeData"
            initialItems={["Save $500", "Pay Internet", "No Impulse Buy"]} 
            color="#ef4444" // Red
          />
        </div>
      </div>

    </div>
  );
}

export default App;