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
          {/* 지도 영역 */}
          <div className="lg:col-span-3">
            <div className="relative h-[450px] rounded-2xl overflow-hidden border border-gray-200 bg-[#e8efe0]">
              {/* 지도 배경 격자 */}
              <svg className="absolute inset-0 w-full h-full opacity-30" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#2E7D32" strokeWidth="0.5"/>
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
              </svg>

              {/* 도로 모양 장식 */}
              <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
                <line x1="0" y1="55%" x2="100%" y2="55%" stroke="#2E7D32" strokeWidth="8"/>
                <line x1="35%" y1="0" x2="35%" y2="100%" stroke="#2E7D32" strokeWidth="5"/>
                <line x1="70%" y1="30%" x2="100%" y2="50%" stroke="#2E7D32" strokeWidth="4"/>
              </svg>

              {/* 선택된 지점 or 기본 본사 정보 */}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6">
                <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-sm">
                  {selectedBranch ? (
                    <>
                      <div className="flex items-center gap-2 mb-3">
                        <span className="w-8 h-8 bg-brand-orange rounded-full flex items-center justify-center text-white text-sm font-black">📍</span>
                        <div>
                          <p className="font-black text-brand-dark text-base">{selectedBranch.name}</p>
                          <span className="text-xs bg-brand-green/10 text-brand-green font-bold px-2 py-0.5 rounded-full">{selectedBranch.region}</span>
                        </div>
                      </div>
                      <p className="text-brand-gray text-sm mb-1">{selectedBranch.address}</p>
                      <p className="text-brand-gray text-sm mb-4">{selectedBranch.phone}</p>
                      <a
                        href={`https://map.naver.com/v5/search/${encodeURIComponent(selectedBranch.address)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 w-full bg-[#03C75A] hover:bg-[#02b351] text-white font-bold py-2.5 rounded-xl text-sm transition-colors"
                      >
                        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
                        네이버 지도에서 보기
                      </a>
                    </>
                  ) : (
                    <>
                      <div className="flex items-center gap-2 mb-3">
                        <span className="w-8 h-8 bg-brand-green rounded-full flex items-center justify-center text-white text-sm font-black">본</span>
                        <div>
                          <p className="font-black text-brand-dark text-base">유아파크골프 본사</p>
                          <span className="text-xs bg-brand-green/10 text-brand-green font-bold px-2 py-0.5 rounded-full">광주 서구</span>
                        </div>
                      </div>
                      <p className="text-brand-gray text-sm mb-1">광주광역시 서구 동림2지구길5 1층</p>
                      <p className="text-brand-gray text-sm mb-4">대한인성교육 연구원</p>
                      <a
                        href={`https://map.naver.com/v5/search/${encodeURIComponent('광주광역시 서구 동림2지구길5 대한인성교육연구원')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 w-full bg-[#03C75A] hover:bg-[#02b351] text-white font-bold py-2.5 rounded-xl text-sm transition-colors"
                      >
                        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
                        네이버 지도에서 보기
                      </a>
                    </>
                  )}
                </div>
                <p className="text-brand-dark/40 text-xs mt-3">좌측 목록에서 지점을 선택하면 위치를 확인할 수 있습니다</p>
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
