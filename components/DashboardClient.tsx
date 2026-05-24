"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { addDays, differenceInMinutes, format, isSameDay, parseISO, startOfDay, subDays } from "date-fns";
import { ptBR } from "date-fns/locale";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { CalendarDays, Clock, Flame, Plus, Save, Target, Trash2, UserRound, X } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { loadUserData, saveUserData } from "@/lib/local-store";
import { AppData, Fast, Meal } from "@/lib/types";

type UserInfo = {
  id: string;
  email?: string;
};

const categories: Meal["category"][] = ["Cafe", "Almoco", "Jantar", "Lanche"];

export function DashboardClient() {
  const [user, setUser] = useState<UserInfo | null>(null);
  const [data, setData] = useState<AppData | null>(null);
  const [authError, setAuthError] = useState("");
  const [mealName, setMealName] = useState("");
  const [mealCalories, setMealCalories] = useState("");
  const [mealCategory, setMealCategory] = useState<Meal["category"]>("Almoco");
  const [mealDate, setMealDate] = useState(todayInput());
  const [goalDraft, setGoalDraft] = useState("2000");
  const [fastTarget, setFastTarget] = useState("16");
  const [chartMode, setChartMode] = useState<"calorias" | "jejum">("calorias");
  const [profileNameDraft, setProfileNameDraft] = useState("");
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  useEffect(() => {
    async function loadSession() {
      try {
        const supabase = createClient();
        const {
          data: { user: currentUser },
        } = await supabase.auth.getUser();

        if (!currentUser) {
          window.location.href = "/login";
          return;
        }

        const userInfo = { id: currentUser.id, email: currentUser.email ?? undefined };
        const stored = loadUserData(currentUser.id);
        setUser(userInfo);
        setData(stored);
        setGoalDraft(String(stored.goal.dailyCalories));
        setProfileNameDraft(stored.profile.name);
      } catch (caught) {
        setAuthError(caught instanceof Error ? caught.message : "Não foi possível carregar a sessão.");
      }
    }

    loadSession();
  }, []);

  useEffect(() => {
    if (user && data) saveUserData(user.id, data);
  }, [data, user]);

  const todayMeals = useMemo(() => {
    if (!data) return [];
    return data.meals.filter((meal) => isSameDay(parseISO(meal.date), new Date()));
  }, [data]);

  const activeFast = useMemo(() => data?.fasts.find((fast) => !fast.endedAt), [data]);

  const todayCalories = todayMeals.reduce((total, meal) => total + meal.calories, 0);
  const dailyGoal = data?.goal.dailyCalories ?? 0;
  const goalPercent = dailyGoal > 0 ? Math.min(100, Math.round((todayCalories / dailyGoal) * 100)) : 0;
  const finishedFasts = data?.fasts.filter((fast) => fast.endedAt) ?? [];
  const weekly = useMemo(() => buildWeeklyData(data), [data]);
  const displayName = data?.profile.name.trim() || "Usuário";

  function addMeal(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!data) return;

    const calories = Number(mealCalories);
    if (!mealName.trim() || !Number.isFinite(calories) || calories <= 0) return;

    const meal: Meal = {
      id: crypto.randomUUID(),
      name: mealName.trim(),
      calories: Math.round(calories),
      category: mealCategory,
      date: mealDate,
    };

    setData({ ...data, meals: [meal, ...data.meals] });
    setMealName("");
    setMealCalories("");
  }

  function removeMeal(id: string) {
    if (!data) return;
    setData({ ...data, meals: data.meals.filter((meal) => meal.id !== id) });
  }

  function saveGoal(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!data) return;

    const dailyCalories = Number(goalDraft);
    if (!Number.isFinite(dailyCalories) || dailyCalories <= 0) return;

    setData({ ...data, goal: { dailyCalories: Math.round(dailyCalories) } });
  }

  function startFast() {
    if (!data || activeFast) return;

    const targetHours = Number(fastTarget);
    const fast: Fast = {
      id: crypto.randomUUID(),
      startedAt: new Date().toISOString(),
      targetHours: Number.isFinite(targetHours) && targetHours > 0 ? targetHours : 16,
    };

    setData({ ...data, fasts: [fast, ...data.fasts] });
  }

  function finishFast() {
    if (!data || !activeFast) return;

    setData({
      ...data,
      fasts: data.fasts.map((fast) =>
        fast.id === activeFast.id ? { ...fast, endedAt: new Date().toISOString() } : fast,
      ),
    });
  }

  function removeFast(id: string) {
    if (!data) return;
    setData({ ...data, fasts: data.fasts.filter((fast) => fast.id !== id) });
  }

  function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!data) return;

    setData({ ...data, profile: { name: profileNameDraft.trim() } });
    setIsProfileOpen(false);
  }

  if (authError) {
    return (
      <div className="container dashboard">
        <div className="card">
          <h1 style={{ fontSize: "2rem" }}>Configuração necessária</h1>
          <p className="error">{authError}</p>
          <p className="helper">
            Crie um projeto no Supabase, copie `.env.example` para `.env.local` e informe a URL e a
            chave pública anon.
          </p>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="container dashboard">
        <div className="card">
          <p className="helper">Carregando seus registros...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container dashboard">
      <div className="dashboard-header">
        <div>
          <p className="eyebrow">Painel protegido</p>
          <h1 style={{ fontSize: "2.4rem", lineHeight: 1.08 }}>Olá, {displayName}</h1>
          <p className="helper">
            Registros locais vinculados à sua sessão. Você vê apenas as informações salvas para este usuário.
          </p>
        </div>
        <button className="button secondary" type="button" onClick={() => setIsProfileOpen(true)}>
          <UserRound size={18} />
          Perfil
        </button>
      </div>

      {isProfileOpen && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Editar perfil">
          <div className="modal">
            <div className="section-title">
              <div>
                <h2>Perfil</h2>
                <p className="helper">Escolha como seu nome aparece no painel.</p>
              </div>
              <button
                className="button secondary icon"
                type="button"
                onClick={() => setIsProfileOpen(false)}
                aria-label="Fechar perfil"
                title="Fechar perfil"
              >
                <X size={18} />
              </button>
            </div>
            <form className="form" onSubmit={saveProfile}>
              <label className="field">
                <span>Nome</span>
                <input
                  className="input"
                  value={profileNameDraft}
                  onChange={(event) => setProfileNameDraft(event.target.value)}
                  placeholder="Seu nome"
                  maxLength={40}
                />
              </label>
              {user?.email && <p className="helper">Conta: {user.email}</p>}
              <button className="button" type="submit">
                <Save size={18} />
                Salvar perfil
              </button>
            </form>
          </div>
        </div>
      )}

      <section className="grid three" aria-label="Resumo diário">
        <article className="card stat">
          <div className="stat-top">
            <span>Calorias hoje</span>
            <Flame size={22} />
          </div>
          <div>
            <div className="stat-number">{todayCalories}</div>
            <div className="helper">Meta: {dailyGoal} kcal</div>
            <div className="progress-track" style={{ marginTop: 12 }}>
              <div className="progress-fill" style={{ width: `${goalPercent}%` }} />
            </div>
          </div>
        </article>

        <article className="card stat">
          <div className="stat-top">
            <span>Refeições hoje</span>
            <CalendarDays size={22} />
          </div>
          <div>
            <div className="stat-number">{todayMeals.length}</div>
            <div className="helper">Itens registrados para {format(new Date(), "dd/MM", { locale: ptBR })}</div>
          </div>
        </article>

        <article className="card stat">
          <div className="stat-top">
            <span>Jejum atual</span>
            <Clock size={22} />
          </div>
          <div>
            <div className="stat-number">{activeFast ? formatFastDuration(activeFast) : "0h"}</div>
            <div className="helper">{activeFast ? `Meta: ${activeFast.targetHours}h` : "Nenhum ciclo em andamento"}</div>
          </div>
        </article>
      </section>

      <section className="grid two" style={{ marginTop: 18 }}>
        <article className="card">
          <div className="section-title">
            <div>
              <h2>Refeições</h2>
              <p className="helper">Inclua registros objetivos, sem julgamentos sobre os alimentos.</p>
            </div>
          </div>
          <form className="inline-form" onSubmit={addMeal}>
            <label className="field">
              <span>Nome</span>
              <input className="input" value={mealName} onChange={(event) => setMealName(event.target.value)} required />
            </label>
            <label className="field">
              <span>Calorias</span>
              <input
                className="input"
                type="number"
                min="1"
                value={mealCalories}
                onChange={(event) => setMealCalories(event.target.value)}
                required
              />
            </label>
            <label className="field">
              <span>Categoria</span>
              <select
                className="select"
                value={mealCategory}
                onChange={(event) => setMealCategory(event.target.value as Meal["category"])}
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </label>
            <label className="field">
              <span>Data</span>
              <input className="input" type="date" value={mealDate} onChange={(event) => setMealDate(event.target.value)} />
            </label>
            <button className="button icon" type="submit" aria-label="Adicionar refeição" title="Adicionar refeição">
              <Plus size={20} />
            </button>
          </form>

          <div className="list">
            {todayMeals.length === 0 && <p className="helper">Nenhuma refeição registrada hoje.</p>}
            {todayMeals.map((meal) => (
              <div className="list-item" key={meal.id}>
                <div>
                  <div className="list-title">{meal.name}</div>
                  <div className="list-meta">
                    {meal.category} · {meal.calories} kcal
                  </div>
                </div>
                <button
                  className="button secondary icon"
                  type="button"
                  onClick={() => removeMeal(meal.id)}
                  aria-label="Remover refeição"
                  title="Remover refeição"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
          </div>
        </article>

        <article className="card">
          <div className="section-title">
            <div>
              <h2>Metas e jejum</h2>
              <p className="helper">Defina referências moderadas e acompanhe os ciclos em andamento.</p>
            </div>
          </div>

          <form className="form" onSubmit={saveGoal}>
            <label className="field">
              <span>Meta diária de calorias</span>
              <input
                className="input"
                type="number"
                min="1"
                value={goalDraft}
                onChange={(event) => setGoalDraft(event.target.value)}
              />
            </label>
            <button className="button secondary" type="submit">
              <Save size={18} />
              Salvar meta
            </button>
          </form>

          <div style={{ height: 1, background: "var(--line)", margin: "20px 0" }} />

          <div className="form">
            <label className="field">
              <span>Meta do ciclo de jejum em horas</span>
              <input
                className="input"
                type="number"
                min="1"
                value={fastTarget}
                onChange={(event) => setFastTarget(event.target.value)}
                disabled={Boolean(activeFast)}
              />
            </label>
            {activeFast ? (
              <button className="button danger" type="button" onClick={finishFast}>
                <Clock size={18} />
                Encerrar ciclo
              </button>
            ) : (
              <button className="button" type="button" onClick={startFast}>
                <Target size={18} />
                Iniciar ciclo
              </button>
            )}
          </div>

          <div className="list">
            {finishedFasts.slice(0, 4).map((fast) => (
              <div className="list-item" key={fast.id}>
                <div>
                  <div className="list-title">{formatFastDuration(fast)}</div>
                  <div className="list-meta">
                    {format(parseISO(fast.startedAt), "dd/MM HH:mm")} · meta {fast.targetHours}h
                  </div>
                </div>
                <button
                  className="button secondary icon"
                  type="button"
                  onClick={() => removeFast(fast.id)}
                  aria-label="Remover ciclo"
                  title="Remover ciclo"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="card" style={{ marginTop: 18 }}>
        <div className="section-title">
          <div>
            <h2>Progresso semanal</h2>
            <p className="helper">Resumo dos últimos sete dias para apoiar acompanhamento, não comparação.</p>
          </div>
          <div className="tabs" aria-label="Alternar gráfico">
            <button
              className={`tab ${chartMode === "calorias" ? "active" : ""}`}
              type="button"
              onClick={() => setChartMode("calorias")}
            >
              Calorias
            </button>
            <button
              className={`tab ${chartMode === "jejum" ? "active" : ""}`}
              type="button"
              onClick={() => setChartMode("jejum")}
            >
              Jejum
            </button>
          </div>
        </div>
        <div className="chart-box">
          <ResponsiveContainer width="100%" height="100%">
            {chartMode === "calorias" ? (
              <BarChart data={weekly}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="label" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="calorias" fill="#206c54" radius={[6, 6, 0, 0]} />
              </BarChart>
            ) : (
              <LineChart data={weekly}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="label" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="jejum" stroke="#cc7a31" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            )}
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  );
}

function todayInput() {
  return format(new Date(), "yyyy-MM-dd");
}

function formatFastDuration(fast: Fast) {
  const end = fast.endedAt ? parseISO(fast.endedAt) : new Date();
  const minutes = Math.max(0, differenceInMinutes(end, parseISO(fast.startedAt)));
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  return `${hours}h${remainingMinutes ? ` ${remainingMinutes}min` : ""}`;
}

function buildWeeklyData(data: AppData | null) {
  const start = startOfDay(subDays(new Date(), 6));

  return Array.from({ length: 7 }, (_, index) => {
    const day = addDays(start, index);
    const calories =
      data?.meals
        .filter((meal) => isSameDay(parseISO(meal.date), day))
        .reduce((total, meal) => total + meal.calories, 0) ?? 0;

    const fastingMinutes =
      data?.fasts
        .filter((fast) => fast.endedAt && isSameDay(parseISO(fast.startedAt), day))
        .reduce((total, fast) => {
          return total + differenceInMinutes(parseISO(fast.endedAt as string), parseISO(fast.startedAt));
        }, 0) ?? 0;

    return {
      label: format(day, "EEE", { locale: ptBR }),
      calorias: calories,
      jejum: Number((fastingMinutes / 60).toFixed(1)),
    };
  });
}
