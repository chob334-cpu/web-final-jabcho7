# 내 주변 영화관
- 한 줄 소개 : 내 위치나 지역 이름으로 가까운 영화관을 지도와 목록으로 보여 줍니다
- 만든 사람 : github07

## 쓰는 API
| API 이름 | 제공기관 | 대표 요청 주소(키 자리는 KEY) | 키 이름 | 발급처와 승인 시간 |
|---|---|---|---|---|
| Places API | Geoapify | https://api.geoapify.com/v2/places?categories=entertainment.cinema&filter=circle:경도,위도,5000&limit=10&lang=ko&apiKey=KEY | GEOAPIFY_KEY | myprojects.geoapify.com, 가입 후 발급 |
| Geocoding API | Geoapify | https://api.geoapify.com/v1/geocode/search?text=지역이름&limit=1&lang=ko&apiKey=KEY | GEOAPIFY_KEY | 위와 같음 |
| 지도 타일(키 없음) | OpenStreetMap | https://tile.openstreetmap.org/{z}/{x}/{y}.png | 필요 없음 | - |


## 출처
- 영화관 위치와 주소 검색: Geoapify(geoapify.com), OpenStreetMap 데이터 기반
- 지도: OpenStreetMap contributors(ODbL), 지도 라이브러리 Leaflet(leafletjs.com)

## 생성형 AI 사용 내역 (없으면 "없음")
- 날짜, 질문 요지, 답변 요약, 채택 여부, 관련 파일 :
2026-11-26 지도와 검색기능을 이용하려면 사용할수있는 무료 api 어떤게 있는가 
-> 오픈소스 지도와 geoapify 사용 추천
