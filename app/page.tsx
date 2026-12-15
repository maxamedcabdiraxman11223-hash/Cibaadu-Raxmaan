"use client";

import React, { useEffect, useState } from "react";
import { SCHOOL_CONFIG } from "@/config/schoolConfig";
import { Users, BookOpen, DollarSign, Plus, Trash2, CheckCircle, XCircle, School, UserCheck, CalendarCheck, RefreshCw } from "lucide-react";

export default function BadeAcademySystem() {
  const [tab, setTab] = useState("dashboard");
  const [students, setStudents] = useState<any[]>([]);
  const [classes, setClasses] = useState<any[]>([]);
  const [teachers, setTeachers] = useState<any[]>([]);
  const [attMap, setAttMap] = useState<Record<string, string>>({});
  const [attDate, setAttDate] = useState(new Date().toISOString().split("T")[0]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("");

  const [sName, setSName] = useState("");
  const [pPhone, setPPhone] = useState("");
  const [sClass, setSClass] = useState("");
  const [sFee, setSFee] = useState(String(SCHOOL_CONFIG.defaultMonthlyFee));

  const [cName, setCName] = useState("");
  const [cTeacher, setCTeacher] = useState("");
  const [cTime, setCTime] = useState("");

  const [tName, setTName] = useState("");
  const [tPhone, setTPhone] = useState("");
  const [tSub, setTSub] = useState("");
  const [tSal, setTSal] = useState("");

  useEffect(() => { loadData(); }, []);
  useEffect(() => { loadAtt(attDate); }, [attDate]);

  async function loadData() {
    setLoading(true);
    try {
      const [r1, r2, r3] = await Promise.all([fetch("/api/students"), fetch("/api/classes"), fetch("/api/teachers")]);
      const [d1, d2, d3] = await Promise.all([r1.json(), r2.json(), r3.json()]);
      if (Array.isArray(d1)) setStudents(d1);
      if (Array.isArray(d2)) setClasses(d2);
      if (Array.isArray(d3)) setTeachers(d3);
    } catch (e) { setMsg("Khalad ayaa ka dhacay xidhiidhka Database-ka."); }
    setLoading(false);
  }

  async function loadAtt(date: string) {
    const r = await fetch(`/api/attendance?date=${date}`);
    const d = await r.json();
    if (Array.isArray(d)) {
      const m: Record<string, string> = {};
      d.forEach((x: any) => { m[x.student_id] = x.status; });
      setAttMap(m);
    }
  }

  async function addStudent(e: React.FormEvent) {
    e.preventDefault();
    await fetch("/api/students", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ full_name: sName, parent_phone: pPhone, class_id: sClass || null, monthly_fee: Number(sFee) }) });
    setSName(""); setPPhone(""); setMsg("Ardayga waa la diiwaangeliyay!"); loadData();
  }

  async function toggleFee(id: string, cur: string) {
    await fetch("/api/students", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, fee_status: cur === "Paid" ? "Unpaid" : "Paid" }) });
    loadData();
  }

  async function delItem(api: string, id: string) {
    if (!confirm("Ma hubtaa inaad tirtirto?")) return;
    await fetch(`/api/${api}?id=${id}`, { method: "DELETE" });
    loadData();
  }

  async function addClass(e: React.FormEvent) {
    e.preventDefault();
    await fetch("/api/classes", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: cName, teacher_name: cTeacher, schedule: cTime }) });
    setCName(""); setCTeacher(""); setCTime(""); setMsg("Xalqadda waa la kaydiyay!"); loadData();
  }

  async function addTeacher(e: React.FormEvent) {
    e.preventDefault();
    await fetch("/api/teachers", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ full_name: tName, phone: tPhone, subject: tSub, salary: Number(tSal) }) });
    setTName(""); setTPhone(""); setTSub(""); setTSal(""); setMsg("Macallinka waa la kaydiyay!"); loadData();
  }

  async function setAtt(student_id: string, status: string) {
    setAttMap(p => ({ ...p, [student_id]: status }));
    await fetch("/api/attendance", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ student_id, attendance_date: attDate, status }) });
  }

  const revenue = students.filter(s => s.fee_status === "Paid").reduce((a, b) => a + Number(b.monthly_fee || 0), 0);
  return (
    <div className="min-h-screen bg-white flex flex-col md:flex-row">
      <aside className="w-full md:w-64 bg-emerald-900 text-white p-5 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-3 border-b border-emerald-700 pb-4 mb-5">
            <School className="w-8 h-8 text-emerald-300" />
            <div>
              <h1 className="font-bold text-lg">{SCHOOL_CONFIG.softwareName}</h1>
              <p className="text-xs text-emerald-300">{SCHOOL_CONFIG.institutionName}</p>
            </div>
          </div>
          <nav className="grid grid-cols-2 md:grid-cols-1 gap-2 text-sm">
            <button onClick={() => setTab("dashboard")} className={`p-2.5 rounded-xl flex items-center gap-2 ${tab === "dashboard" ? "bg-emerald-700 font-bold" : "hover:bg-emerald-800"}`}><DollarSign className="w-4 h-4" /> Guudmar</button>
            <button onClick={() => setTab("students")} className={`p-2.5 rounded-xl flex items-center gap-2 ${tab === "students" ? "bg-emerald-700 font-bold" : "hover:bg-emerald-800"}`}><Users className="w-4 h-4" /> Ardayda</button>
            <button onClick={() => setTab("classes")} className={`p-2.5 rounded-xl flex items-center gap-2 ${tab === "classes" ? "bg-emerald-700 font-bold" : "hover:bg-emerald-800"}`}><BookOpen className="w-4 h-4" /> Xalqadaha</button>
            <button onClick={() => setTab("teachers")} className={`p-2.5 rounded-xl flex items-center gap-2 ${tab === "teachers" ? "bg-emerald-700 font-bold" : "hover:bg-emerald-800"}`}><UserCheck className="w-4 h-4" /> Macallimiinta</button>
            <button onClick={() => setTab("attendance")} className={`p-2.5 rounded-xl flex items-center gap-2 col-span-2 md:col-span-1 ${tab === "attendance" ? "bg-emerald-700 font-bold" : "hover:bg-emerald-800"}`}><CalendarCheck className="w-4 h-4" /> Xaadirinta</button>
          </nav>
        </div>
        <p className="text-xs text-emerald-300 mt-6 pt-4 border-t border-emerald-800 hidden md:block">{SCHOOL_CONFIG.location}</p>
      </aside>

      <main className="flex-1 p-5 md:p-8">
        <div className="flex justify-between items-center border-b pb-4 mb-6">
          <div>
            <h2 className="text-xl font-bold text-slate-800">{SCHOOL_CONFIG.institutionName}</h2>
            <p className="text-xs text-slate-500">{SCHOOL_CONFIG.softwareName}</p>
          </div>
          <button onClick={loadData} className="border px-3 py-1.5 rounded-lg text-xs flex items-center gap-1.5 hover:bg-slate-50"><RefreshCw className="w-3.5 h-3.5" /> Cusboonaysii</button>
        </div>

        {msg && <div className="mb-4 bg-emerald-50 text-emerald-800 p-3 rounded-xl text-sm border border-emerald-200">{msg}</div>}

        {loading ? <p className="text-slate-500">Xogta ayaa soo dhacaysa...</p> : (
          <>
            {tab === "dashboard" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-5 rounded-2xl border shadow-sm"><p className="text-xs text-slate-500">Wadarta Ardayda</p><h3 className="text-2xl font-bold mt-1">{students.length}</h3></div>
                <div className="p-5 rounded-2xl border shadow-sm"><p className="text-xs text-slate-500">Xalqadaha</p><h3 className="text-2xl font-bold text-emerald-700 mt-1">{classes.length}</h3></div>
                <div className="p-5 rounded-2xl border shadow-sm"><p className="text-xs text-slate-500">Macallimiinta</p><h3 className="text-2xl font-bold text-indigo-700 mt-1">{teachers.length}</h3></div>
                <div className="p-5 rounded-2xl border shadow-sm"><p className="text-xs text-slate-500">Dakhliga Bisha</p><h3 className="text-2xl font-bold text-blue-600 mt-1">{SCHOOL_CONFIG.currency}{revenue}</h3></div>
              </div>
            )}
            {tab === "students" && (
              <div className="space-y-6">
                <form onSubmit={addStudent} className="p-4 rounded-2xl border grid grid-cols-1 md:grid-cols-5 gap-3">
                  <input placeholder="Magaca Ardayga" value={sName} onChange={e => setSName(e.target.value)} className="border p-2 rounded-xl text-sm" required />
                  <input placeholder="Tel. Waalidka" value={pPhone} onChange={e => setPPhone(e.target.value)} className="border p-2 rounded-xl text-sm" required />
                  <select value={sClass} onChange={e => setSClass(e.target.value)} className="border p-2 rounded-xl text-sm bg-white">
                    <option value="">Dooro Xalqadda...</option>
                    {classes.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                  <input type="number" placeholder="Lacagta ($)" value={sFee} onChange={e => setSFee(e.target.value)} className="border p-2 rounded-xl text-sm" required />
                  <button type="submit" className="bg-emerald-700 text-white rounded-xl p-2 text-sm font-bold flex items-center justify-center gap-1"><Plus className="w-4 h-4" /> Diiwaangeli</button>
                </form>
                <div className="border rounded-2xl overflow-x-auto">
                  <table className="w-full text-left text-sm whitespace-nowrap">
                    <thead className="bg-slate-100 border-b"><tr><th className="p-3">Ardayga</th><th className="p-3">Tel. Waalidka</th><th className="p-3">Xalqadda</th><th className="p-3">Lacagta</th><th className="p-3">Xaaladda</th><th className="p-3">Tirtir</th></tr></thead>
                    <tbody className="divide-y">
                      {students.map(s => (
                        <tr key={s.id}>
                          <td className="p-3 font-semibold">{s.full_name}</td>
                          <td className="p-3">{s.parent_phone}</td>
                          <td className="p-3">{s.classes?.name || "-"}</td>
                          <td className="p-3">{SCHOOL_CONFIG.currency}{s.monthly_fee}</td>
                          <td className="p-3"><button onClick={() => toggleFee(s.id, s.fee_status)} className={`px-2.5 py-1 rounded-full text-xs font-bold flex items-center gap-1 ${s.fee_status === "Paid" ? "bg-emerald-100 text-emerald-800" : "bg-red-100 text-red-700"}`}>{s.fee_status === "Paid" ? <><CheckCircle className="w-3 h-3" /> Waa Bixiyay</> : <><XCircle className="w-3 h-3" /> Ma Bixin</>}</button></td>
                          <td className="p-3"><button onClick={() => delItem("students", s.id)} className="text-red-500"><Trash2 className="w-4 h-4" /></button></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {tab === "classes" && (
              <div className="space-y-6">
                <form onSubmit={addClass} className="p-4 rounded-2xl border grid grid-cols-1 md:grid-cols-4 gap-3">
                  <input placeholder="Magaca Xalqadda" value={cName} onChange={e => setCName(e.target.value)} className="border p-2 rounded-xl text-sm" required />
                  <input placeholder="Macallinka" value={cTeacher} onChange={e => setCTeacher(e.target.value)} className="border p-2 rounded-xl text-sm" required />
                  <input placeholder="Waqtiga" value={cTime} onChange={e => setCTime(e.target.value)} className="border p-2 rounded-xl text-sm" />
                  <button type="submit" className="bg-emerald-700 text-white rounded-xl p-2 text-sm font-bold flex items-center justify-center gap-1"><Plus className="w-4 h-4" /> Ku Dar</button>
                </form>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {classes.map(c => (
                    <div key={c.id} className="p-4 rounded-2xl border flex justify-between items-start">
                      <div><h4 className="font-bold">{c.name}</h4><p className="text-xs text-slate-600 mt-1">Macallinka: {c.teacher_name}</p><p className="text-xs text-emerald-700 mt-1">{c.schedule}</p></div>
                      <button onClick={() => delItem("classes", c.id)} className="text-red-500"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === "teachers" && (
              <div className="space-y-6">
                <form onSubmit={addTeacher} className="p-4 rounded-2xl border grid grid-cols-1 md:grid-cols-5 gap-3">
                  <input placeholder="Magaca Macallinka" value={tName} onChange={e => setTName(e.target.value)} className="border p-2 rounded-xl text-sm" required />
                  <input placeholder="Telefoonka" value={tPhone} onChange={e => setTPhone(e.target.value)} className="border p-2 rounded-xl text-sm" required />
                  <input placeholder="Maaddada" value={tSub} onChange={e => setTSub(e.target.value)} className="border p-2 rounded-xl text-sm" required />
                  <input type="number" placeholder="Mushaharka ($)" value={tSal} onChange={e => setTSal(e.target.value)} className="border p-2 rounded-xl text-sm" />
                  <button type="submit" className="bg-emerald-700 text-white rounded-xl p-2 text-sm font-bold flex items-center justify-center gap-1"><Plus className="w-4 h-4" /> Kaydi</button>
                </form>
                <div className="border rounded-2xl overflow-x-auto">
                  <table className="w-full text-left text-sm whitespace-nowrap">
                    <thead className="bg-slate-100 border-b"><tr><th className="p-3">Macallinka</th><th className="p-3">Telefoonka</th><th className="p-3">Maaddada</th><th className="p-3">Mushaharka</th><th className="p-3">Tirtir</th></tr></thead>
                    <tbody className="divide-y">
                      {teachers.map(t => (
                        <tr key={t.id}><td className="p-3 font-semibold">{t.full_name}</td><td className="p-3">{t.phone}</td><td className="p-3">{t.subject}</td><td className="p-3">{SCHOOL_CONFIG.currency}{t.salary}</td><td className="p-3"><button onClick={() => delItem("teachers", t.id)} className="text-red-500"><Trash2 className="w-4 h-4" /></button></td></tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {tab === "attendance" && (
              <div className="space-y-4">
                <div className="p-4 rounded-2xl border flex justify-between items-center">
                  <span className="font-bold text-sm">Xaadirinta Maalinlaha</span>
                  <input type="date" value={attDate} onChange={e => setAttDate(e.target.value)} className="border p-1.5 rounded-lg text-sm" />
                </div>
                <div className="border rounded-2xl overflow-x-auto">
                  <table className="w-full text-left text-sm whitespace-nowrap">
                    <thead className="bg-slate-100 border-b"><tr><th className="p-3">Ardayga</th><th className="p-3">Xalqadda</th><th className="p-3">Xaaladda ({attDate})</th></tr></thead>
                    <tbody className="divide-y">
                      {students.map(s => (
                        <tr key={s.id}>
                          <td className="p-3 font-semibold">{s.full_name}</td>
                          <td className="p-3">{s.classes?.name || "-"}</td>
                          <td className="p-3 flex gap-2">
                            <button onClick={() => setAtt(s.id, "Present")} className={`px-2.5 py-1 rounded-lg text-xs font-bold ${attMap[s.id] === "Present" ? "bg-emerald-600 text-white" : "bg-slate-100"}`}>Jooga</button>
                            <button onClick={() => setAtt(s.id, "Absent")} className={`px-2.5 py-1 rounded-lg text-xs font-bold ${attMap[s.id] === "Absent" ? "bg-red-600 text-white" : "bg-slate-100"}`}>Maqan</button>
                            <button onClick={() => setAtt(s.id, "Late")} className={`px-2.5 py-1 rounded-lg text-xs font-bold ${attMap[s.id] === "Late" ? "bg-amber-500 text-white" : "bg-slate-100"}`}>Daahay</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
