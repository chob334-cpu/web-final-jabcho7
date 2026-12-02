# 사이트 이름
<!-- TODO README: 맨 위 제목(사이트 이름), 아래 목록과 표를 내 사이트에 맞게 채우기 -->
- 한 줄 소개 : 영화를 좋아하는 사람들이 최신 트렌드 영화를 한눈에
- 만든 사람 : 이재석(jabcho7)
- 사이트 주소 : https://jabcho7.github.io/web-final/
- 저장소 주소 : https://github.com/jabcho7/web-final
- Velog 글 : https://velog.io/jabcho7/...
- 키 관리 : 키는 keys.js에 적어 저장소에 함께 올립니다(공개). 브라우저가 부르는 키는 어떻게 해도 배포 사이트에서 보이므로 무료 교육용 키만 씁니다.

## 페이지
| 페이지 | 파일 | 보여 주는 것 |
|---|---|---|
| 보드 | index.html, board.js, board.css | 영화 목록 |
| 박스오피스 | boxoffice.html, boxoffice.js, boxoffice.css | 어제 기준 영화 순위 |
| 상세 | detail.html, detail.js, detail.css | 해당 영화 관련 정보 |
| 플러스원 | pages/jabcho7/ | 근처 영화관 위치 확인 |

## 사용 API
| API | 제공기관 | 대표 요청 주소(키 자리는 KEY) | 키 이름 | 쓰는 페이지 |
|---|---|---|---|---|
| TMDB | TMDB | | TMDB_KEY | 보드, 상세, 박스오피스(포스터) |
| KOBIS | 영화진흥위원회 | | KOBIS_KEY | 박스오피스 |
| Geoapify  | Geoapify | https://api.geoapify.com/v2/places?categories=entertainment.cinema | Geoapify_KEY| 근처 영화관 조회 |

## 기능 확인표
| 기능 | 상태(완성, 일부, 없음) | 시연 방법 |
|---|---|---|
| 1 TMDB 실시간 목록 | 완성 | API 연동해 불러옴 |
| 2 요청을 바꾸는 검색 | 완성 | 수업시간 배운 내용 바탕 |
| 3 정렬 2가지 | 완성 | 수업시간 배운 내용 바탕  |
| 4 상세 두 번째 호출(목록에 없던 정보 2개) | | |
| 5 찜과 찜 모두 지우기 | 완성 | 수업 및 실습과제 내용 바탕 |
| 6 KOBIS 박스오피스 + TMDB 영화 포스터 매칭 | 완성 | 포스터 연동 불러오기 |
| 플러스원 페이지(키가 필요한 API) | 근처 영화관 조회 | Geoapify |
| 도전 과제(했다면 이름) | | |

## 주고받은 페이지
보낸 PR(아웃바운드: 내 플러스원을 받아 간 사람)

| 받아 간 사람 아이디 | PR 링크 |
|---|---|
| nazign | web-final-nazign |

받은 PR(인바운드: 내 사이트 메뉴에 단 동료 페이지)

| 보낸 사람 아이디 | 페이지 이름 | PR 링크 |
|---|---|---|
| | | |

## 첫 사용자 의견과 고친 것
- 받은 의견 3줄 :
- 고친 것 1개 :

## 생성형 AI 사용 내역 (없으면 "없음")
- 날짜, 질문 요지, 답변 요약, 채택 여부, 관련 파일 :
