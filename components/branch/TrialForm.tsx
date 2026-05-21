'use client';

import { useState } from 'react';
import { branches } from '@/data/branches';

interface FormData {
  childName: string;
  childAge: string;
  guardianName: string;
  phone: string;
  branch: string;
  preferDate: string;
  ageClass: string;
  memo: string;
  agree: boolean;
}

const initialForm: FormData = {
  childName: '',
  childAge: '',
  guardianName: '',
  phone: '',
  branch: '',
  preferDate: '',
  ageClass: '',
  memo: '',
  agree: false,
};

export default function TrialForm() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});

  const validate = () => {
    const errs: typeof errors = {};
    if (!form.childName.trim()) errs.childName = '자녀 이름을 입력해주세요.';
    if (!form.childAge) errs.childAge = '연령을 선택해주세요.';
    if (!form.guardianName.trim()) errs.guardianName = '보호자 이름을 입력해주세요.';
    if (!form.phone.trim()) errs.phone = '연락처를 입력해주세요.';
    else if (!/^01[0-9]-?\d{3,4}-?\d{4}$/.test(form.phone.replace(/-/g, '')))
      errs.phone = '올바른 연락처 형식으로 입력해주세요.';
    if (!form.branch) errs.branch = '희망 지점을 선택해주세요.';
    if (!form.ageClass) errs.ageClass = '수업 과정을 선택해주세요.';
    if (!form.agree) errs.agree = '개인정보 수집에 동의해주세요.';
    return errs;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    // 백엔드 연동 예정 — 현재 UI 전용
    setSubmitted(true);
  };

  const update = (field: keyof FormData, value: string | boolean) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const inputCls = (field: keyof FormData) =>
    `w-full px-4 py-3 rounded-xl border text-sm text-brand-dark placeholder-gray-400 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-brand-green/50 ${
      errors[field] ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-white hover:border-gray-300'
    }`;

  if (submitted) {
    return (
      <section id="trial-form" className="py-20 md:py-24 bg-brand-cream">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <div className="bg-white rounded-3xl p-12 shadow-sm">
            <div className="text-6xl mb-6">🎉</div>
            <h3 className="text-2xl font-black text-brand-dark mb-3">신청이 완료되었습니다!</h3>
            <p className="text-brand-gray leading-relaxed mb-6">
              입력하신 연락처로 1~2 영업일 내에 담당자가 연락드립니다.<br />
              문의사항은 1588-0000으로 연락해주세요.
            </p>
            <button
              onClick={() => { setSubmitted(false); setForm(initialForm); }}
              className="bg-brand-green text-white font-bold px-8 py-3.5 rounded-full hover:bg-brand-green-dark transition-colors duration-200"
            >
              다시 신청하기
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="trial-form" className="py-20 md:py-24 bg-brand-cream">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block bg-brand-orange/10 text-brand-orange text-sm font-bold px-4 py-1.5 rounded-full mb-4">
            무료 체험 신청
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-brand-dark mb-3">
            지금 바로 무료 체험을 신청하세요
          </h2>
          <p className="text-brand-gray">
            작성 후 1~2 영업일 내 담당자가 연락드립니다. 부담 없이 신청해보세요!
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl p-8 md:p-10 shadow-sm space-y-6"
          noValidate
        >
          {/* 자녀 정보 */}
          <div>
            <h3 className="font-black text-brand-dark text-base mb-4 flex items-center gap-2">
              <span className="w-6 h-6 bg-brand-green text-white rounded-full flex items-center justify-center text-xs font-bold">1</span>
              자녀 정보
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-brand-dark mb-1.5">
                  자녀 이름 <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="홍길동"
                  value={form.childName}
                  onChange={(e) => update('childName', e.target.value)}
                  className={inputCls('childName')}
                />
                {errors.childName && <p className="text-red-500 text-xs mt-1">{errors.childName}</p>}
              </div>
              <div>
                <label className="block text-sm font-semibold text-brand-dark mb-1.5">
                  연령 <span className="text-red-500">*</span>
                </label>
                <select
                  value={form.childAge}
                  onChange={(e) => update('childAge', e.target.value)}
                  className={inputCls('childAge')}
                >
                  <option value="">연령 선택</option>
                  {Array.from({ length: 9 }, (_, i) => i + 5).map((age) => (
                    <option key={age} value={age}>{age}세</option>
                  ))}
                </select>
                {errors.childAge && <p className="text-red-500 text-xs mt-1">{errors.childAge}</p>}
              </div>
            </div>
          </div>

          {/* 보호자 정보 */}
          <div>
            <h3 className="font-black text-brand-dark text-base mb-4 flex items-center gap-2">
              <span className="w-6 h-6 bg-brand-green text-white rounded-full flex items-center justify-center text-xs font-bold">2</span>
              보호자 정보
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-brand-dark mb-1.5">
                  보호자 이름 <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="김철수"
                  value={form.guardianName}
                  onChange={(e) => update('guardianName', e.target.value)}
                  className={inputCls('guardianName')}
                />
                {errors.guardianName && <p className="text-red-500 text-xs mt-1">{errors.guardianName}</p>}
              </div>
              <div>
                <label className="block text-sm font-semibold text-brand-dark mb-1.5">
                  연락처 <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  placeholder="010-0000-0000"
                  value={form.phone}
                  onChange={(e) => update('phone', e.target.value)}
                  className={inputCls('phone')}
                />
                {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
              </div>
            </div>
          </div>

          {/* 수업 정보 */}
          <div>
            <h3 className="font-black text-brand-dark text-base mb-4 flex items-center gap-2">
              <span className="w-6 h-6 bg-brand-green text-white rounded-full flex items-center justify-center text-xs font-bold">3</span>
              수업 신청 정보
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-brand-dark mb-1.5">
                  희망 지점 <span className="text-red-500">*</span>
                </label>
                <select
                  value={form.branch}
                  onChange={(e) => update('branch', e.target.value)}
                  className={inputCls('branch')}
                >
                  <option value="">지점 선택</option>
                  {branches.map((b) => (
                    <option key={b.id} value={b.name}>{b.name}</option>
                  ))}
                </select>
                {errors.branch && <p className="text-red-500 text-xs mt-1">{errors.branch}</p>}
              </div>
              <div>
                <label className="block text-sm font-semibold text-brand-dark mb-1.5">
                  수업 과정 <span className="text-red-500">*</span>
                </label>
                <select
                  value={form.ageClass}
                  onChange={(e) => update('ageClass', e.target.value)}
                  className={inputCls('ageClass')}
                >
                  <option value="">과정 선택</option>
                  <option value="유아부 (5~7세)">유아부 (5~7세)</option>
                  <option value="초등저학년 (8~10세)">초등저학년 (8~10세)</option>
                  <option value="초등고학년 (11~13세)">초등고학년 (11~13세)</option>
                </select>
                {errors.ageClass && <p className="text-red-500 text-xs mt-1">{errors.ageClass}</p>}
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-semibold text-brand-dark mb-1.5">
                  희망 체험 날짜
                </label>
                <input
                  type="date"
                  value={form.preferDate}
                  onChange={(e) => update('preferDate', e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  className={inputCls('preferDate')}
                />
              </div>
            </div>
          </div>

          {/* 문의사항 */}
          <div>
            <label className="block text-sm font-semibold text-brand-dark mb-1.5">
              문의사항 (선택)
            </label>
            <textarea
              rows={4}
              placeholder="궁금하신 점이나 특별히 알려주실 내용을 자유롭게 작성해주세요."
              value={form.memo}
              onChange={(e) => update('memo', e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-brand-dark placeholder-gray-400 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-brand-green/50 hover:border-gray-300 resize-none"
            />
          </div>

          {/* 개인정보 동의 */}
          <div className="bg-gray-50 rounded-xl p-4">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={form.agree}
                onChange={(e) => update('agree', e.target.checked)}
                className="w-5 h-5 mt-0.5 accent-brand-green cursor-pointer flex-shrink-0"
              />
              <div>
                <span className="text-sm font-semibold text-brand-dark">
                  개인정보 수집·이용에 동의합니다 <span className="text-red-500">*</span>
                </span>
                <p className="text-xs text-brand-gray mt-1">
                  수집 항목: 자녀 이름·연령, 보호자 이름·연락처 / 목적: 체험 수업 안내 및 상담 / 보유기간: 상담 완료 후 1개월
                </p>
              </div>
            </label>
            {errors.agree && <p className="text-red-500 text-xs mt-2 ml-8">{errors.agree}</p>}
          </div>

          <button
            type="submit"
            className="w-full bg-brand-orange hover:bg-brand-orange-dark text-white font-black text-lg py-4 rounded-2xl transition-all duration-200 shadow-md hover:shadow-lg hover:-translate-y-0.5"
          >
            무료 체험 신청하기 →
          </button>

          <p className="text-center text-brand-gray text-xs">
            전화 상담을 원하시면 📞 <strong>1588-0000</strong>으로 연락주세요 (평일 09:00~18:00)
          </p>
        </form>
      </div>
    </section>
  );
}
