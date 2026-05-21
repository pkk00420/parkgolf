'use client';

import { useState } from 'react';
import { branches, regions, type Branch } from '@/data/branches';
import Link from 'next/link';

export default function BranchMap() {
  const [selectedRegion, setSelectedRegion] = useState('전체');
  const [selectedBranch, setSelectedBranch] = useState<Branch | null>(null);

  const filtered =
    selectedRegion === '전체'
      ? branches
      : branches.filter((b) => b.region === selectedRegion);

  return (
    <section className="py-20 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block bg-brand-green/10 text-brand-green text-sm font-bold px-4 py-1.5 rounded-full mb-4">
            가맹점 찾기
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-brand-dark mb-3">
            가까운 가맹점을 찾아보세요
          </h2>
          <p className="text-brand-gray">전국 {branches.length}개 가맹점에서 운영 중입니다.</p>
        </div>

        {/* 지역 필터 */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {regions.map((region) => (
            <button
              key={region}
              onClick={() => { setSelectedRegion(region); setSelectedBranch(null); }}
              className={`px-5 py-2 rounded-full text-sm font-bold transition-all duration-200 ${
                selectedRegion === region
                  ? 'bg-brand-green text-white shadow-md'
                  : 'bg-gray-100 text-brand-gray hover:bg-gray-200'
              }`}
            >
              {region}
              {region !== '전체' && (
                <span className="ml-1 text-xs opacity-70">
                  ({branches.filter((b) => b.region === region).length})
                </span>
              )}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* 지도 영역 (네이버 지도 API 연동 예정) */}
          <div className="lg:col-span-3">
            <div className="relative h-[450px] bg-brand-cream rounded-2xl overflow-hidden border border-gray-200">
              {/* 지도 플레이스홀더 */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
                <div className="text-5xl mb-4">🗺️</div>
                <h3 className="font-black text-brand-dark text-xl mb-2">네이버 지도 연동 예정</h3>
                <p className="text-brand-gray text-sm max-w-xs">
                  실제 서비스 시 네이버 지도 API를 연동하여 전국 가맹점 위치를 지도에서 확인할 수 있습니다.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-2">
                  {filtered.map((branch) => (
                    <button
                      key={branch.id}
                      onClick={() => setSelectedBranch(branch)}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all duration-200 ${
                        selectedBranch?.id === branch.id
                          ? 'bg-brand-green text-white'
                          : 'bg-white text-brand-dark border border-gray-200 hover:border-brand-green'
                      }`}
                    >
                      📍 {branch.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 가맹점 목록 */}
          <div className="lg:col-span-2 space-y-3 max-h-[450px] overflow-y-auto pr-1">
            {filtered.length === 0 ? (
              <div className="text-center py-12 text-brand-gray">
                해당 지역에 가맹점이 없습니다.
              </div>
            ) : (
              filtered.map((branch) => (
                <button
                  key={branch.id}
                  onClick={() => setSelectedBranch(branch === selectedBranch ? null : branch)}
                  className={`w-full text-left p-4 rounded-xl border transition-all duration-200 ${
                    selectedBranch?.id === branch.id
                      ? 'border-brand-green bg-brand-green/5 shadow-md'
                      : 'border-gray-100 bg-white hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-bold text-brand-dark text-sm">{branch.name}</p>
                      <p className="text-brand-gray text-xs mt-1">{branch.address}</p>
                      <p className="text-brand-gray text-xs mt-0.5">{branch.phone}</p>
                    </div>
                    <span className="text-xs bg-brand-green/10 text-brand-green font-bold px-2.5 py-1 rounded-full flex-shrink-0">
                      {branch.region}
                    </span>
                  </div>

                  {selectedBranch?.id === branch.id && (
                    <div className="mt-3 pt-3 border-t border-brand-green/20 space-y-2">
                      <p className="text-xs text-brand-dark">
                        <span className="font-semibold">운영시간:</span> {branch.hours}
                      </p>
                      <p className="text-xs text-brand-dark">
                        <span className="font-semibold">오픈:</span> {branch.openDate}
                      </p>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {branch.classes.map((cls) => (
                          <span key={cls} className="text-xs bg-brand-blue/10 text-brand-blue font-semibold px-2 py-0.5 rounded">
                            {cls}
                          </span>
                        ))}
                      </div>
                      <Link
                        href="#trial-form"
                        className="block text-center bg-brand-orange text-white font-bold py-2 rounded-lg text-xs mt-2 hover:bg-brand-orange-dark transition-colors"
                      >
                        이 지점 체험 신청 →
                      </Link>
                    </div>
                  )}
                </button>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
