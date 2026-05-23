import React, { useState, useMemo } from 'react';

export default function LuxuryExpenseAI() {

  const [transactions, setTransactions] = useState([
    {
      id: 1,
      title: 'راتب',
      amount: 12000,
      type: 'income',
      category: 'العمل',
      date: '2026-05-20'
    },
    {
      id: 2,
      title: 'مطعم',
      amount: 250,
      type: 'expense',
      category: 'اكل',
      date: '2026-05-21'
    }
  ]);

  const [form, setForm] = useState({
    title: '',
    amount: '',
    type: 'expense',
    category: '',
    date: ''
  });

  const totals = useMemo(() => {
    const income = transactions
      .filter((t) => t.type === 'income')
      .reduce((a, b) => a + Number(b.amount), 0);

    const expense = transactions
      .filter((t) => t.type === 'expense')
      .reduce((a, b) => a + Number(b.amount), 0);

    return {
      income,
      expense,
      balance: income - expense
    };
  }, [transactions]);

  const addTransaction = () => {
    if (!form.title || !form.amount || !form.category) return;

    const newTransaction = {
      id: Date.now(),
      ...form,
      amount: Number(form.amount)
    };

    setTransactions([newTransaction, ...transactions]);

    setForm({
      title: '',
      amount: '',
      type: 'expense',
      category: '',
      date: ''
    });
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  const aiAnalysis = useMemo(() => {
    const categories = {};

    transactions.forEach((t) => {
      if (t.type === 'expense') {
        categories[t.category] =
          (categories[t.category] || 0) + Number(t.amount);
      }
    });

    const topCategory = Object.entries(categories).sort(
      (a, b) => b[1] - a[1]
    )[0];

    if (!topCategory) {
      return 'ابدأ بإضافة المصاريف ليقوم الذكاء الاصطناعي بتحليلها.';
    }

    return `الذكاء الاصطناعي اكتشف أن أكثر فئة صرف لديك هي "${topCategory[0]}" بإجمالي ${topCategory[1]} ريال.`;
  }, [transactions]);

  const exportData = () => {
    const data = JSON.stringify(transactions, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = 'expenses-report.json';
    a.click();
  };

  return (
    <div className="min-h-screen bg-black text-white p-6 font-sans">
      <div className="max-w-7xl mx-auto">
        <div className="bg-gradient-to-r from-purple-700 to-blue-700 rounded-3xl p-8 shadow-2xl mb-8">
          <h1 className="text-5xl font-black mb-3">AI Expenses</h1>
          <p className="text-lg opacity-80">
            موقع إدارة مصاريف ذكي بتحليلات AI
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5 mb-8">
          <div className="bg-green-600 rounded-3xl p-6 shadow-xl">
            <h2 className="text-xl mb-2">الدخل</h2>
            <p className="text-4xl font-bold">{totals.income} ر.س</p>
          </div>

          <div className="bg-red-600 rounded-3xl p-6 shadow-xl">
            <h2 className="text-xl mb-2">المصروفات</h2>
            <p className="text-4xl font-bold">{totals.expense} ر.س</p>
          </div>

          <div className="bg-blue-600 rounded-3xl p-6 shadow-xl">
            <h2 className="text-xl mb-2">الرصيد</h2>
            <p className="text-4xl font-bold">{totals.balance} ر.س</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-zinc-900 rounded-3xl p-6 border border-zinc-800 shadow-2xl">
            <h2 className="text-3xl font-bold mb-5">إضافة عملية</h2>

            <div className="space-y-4">
              <input
                className="w-full bg-zinc-800 rounded-2xl p-4 outline-none"
                placeholder="اسم العملية"
                value={form.title}
                onChange={(e) =>
                  setForm({ ...form, title: e.target.value })
                }
              />

              <input
                type="number"
                className="w-full bg-zinc-800 rounded-2xl p-4 outline-none"
                placeholder="المبلغ"
                value={form.amount}
                onChange={(e) =>
                  setForm({ ...form, amount: e.target.value })
                }
              />

              <input
                className="w-full bg-zinc-800 rounded-2xl p-4 outline-none"
                placeholder="الفئة"
                value={form.category}
                onChange={(e) =>
                  setForm({ ...form, category: e.target.value })
                }
              />

              <input
                type="date"
                className="w-full bg-zinc-800 rounded-2xl p-4 outline-none"
                value={form.date}
                onChange={(e) =>
                  setForm({ ...form, date: e.target.value })
                }
              />

              <select
                className="w-full bg-zinc-800 rounded-2xl p-4 outline-none"
                value={form.type}
                onChange={(e) =>
                  setForm({ ...form, type: e.target.value })
                }
              >
                <option value="expense">مصروف</option>
                <option value="income">دخل</option>
              </select>

              <button
                onClick={addTransaction}
                className="w-full bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-4 text-xl font-bold"
              >
                إضافة
              </button>
            </div>
          </div>

          <div className="bg-zinc-900 rounded-3xl p-6 border border-zinc-800 shadow-2xl">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-3xl font-bold">تحليل الذكاء الاصطناعي</h2>

              <button
                onClick={exportData}
                className="bg-blue-600 px-5 py-3 rounded-2xl font-bold"
              >
                تحميل التقرير
              </button>
            </div>

            <div className="bg-gradient-to-br from-purple-700 to-blue-700 p-6 rounded-3xl text-lg leading-9 shadow-xl">
              {aiAnalysis}
            </div>

            <div className="mt-6 space-y-4 max-h-[400px] overflow-auto pr-2">
              {transactions.map((t) => (
                <div
                  key={t.id}
                  className="bg-zinc-800 rounded-2xl p-4 flex items-center justify-between"
                >
                  <div>
                    <h3 className="text-xl font-bold">{t.title}</h3>
                    <p className="text-zinc-400">
                      {t.category} • {t.date || 'بدون تاريخ'}
                    </p>
                  </div>

                  <div className="text-left">
                    <p
                      className={`text-2xl font-black ${
                        t.type === 'income'
                          ? 'text-green-400'
                          : 'text-red-400'
                      }`}
                    >
                      {t.type === 'income' ? '+' : '-'}
                      {t.amount}
                    </p>

                    <button
                      onClick={() => deleteTransaction(t.id)}
                      className="text-sm text-red-400 mt-2"
                    >
                      حذف
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
