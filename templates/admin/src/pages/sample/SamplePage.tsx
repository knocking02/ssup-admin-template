// import { useState } from "react";
// import {
//   Button,
//   Checkbox,
//   DatePicker,
//   Input,
//   Select,
//   Table,
// } from "@kosme/common/components";
// import type { TableColumnsType } from "@kosme/common/components";
// import styles from "./SamplePage.module.css";
// import { dayjs } from "@kosme/common";

// const workTypes = [
//   "공제/내일",
//   "공제/청년",
//   "웹/내일",
//   "웹/청년",
//   "모바일",
//   "기타",
// ];
// const titles = [
//   "미납납부 관련 확인 요청",
//   "자동이체 오류 확인 요청드립니다.",
//   "중도해지 전문전송일 관련 문의",
//   "공제 협약명 매칭 요청드립니다.",
//   "위탁판매기관 선정 삭제 요청",
//   "중도해지 전문전송일 관련 문의",
//   "납부상태 변경요청",
//   "비밀번호 초기화 요청",
//   "납부상담 관련 문의",
// ];
// const initialRows = titles.map((title, i) => ({
//   id: 14502 - i,
//   category: i === 1 ? "기타" : "문의",
//   status: i === 3 ? "접수" : "완료",
//   title: `[공제시스템] ${title}`,
//   attachment: [2, 3, 5, 8].includes(i),
//   requester: `요청자${i + 1}`,
//   date: i < 4 ? "2026-11-16" : "2026-11-13",
//   receiver: "접수담당자",
//   handler: "처리담당자",
//   count: i === 3 ? "처리완료 0건" : "처리완료 1건",
//   work: workTypes[i % workTypes.length],
//   due: "2026-12-01",
//   description: `안녕하세요.\n${title}\n확인 부탁드립니다.`,
// }));
// type Row = (typeof initialRows)[number];
// const defaults = {
//   kind: "전체",
//   status: "전체",
//   category: "전체",
//   work: "전체",
//   from: "2026-01-01",
//   to: "2026-11-24",
// };
// const options = (values: string[]) =>
//   values.map((value) => ({ label: value, value }));
// const columns: TableColumnsType<Row> = [
//   {
//     title: "순번",
//     dataIndex: "id",
//     width: 70,
//     align: "center",
//     sorter: (a, b) => a.id - b.id,
//     render: (v: number) => v.toLocaleString(),
//   },
//   { title: "요청구분", dataIndex: "category", width: 85, align: "center" },
//   { title: "진행상태", dataIndex: "status", width: 85, align: "center" },
//   { title: "제목", dataIndex: "title", width: 390, ellipsis: true },
//   {
//     title: "파일첨부",
//     dataIndex: "attachment",
//     width: 70,
//     align: "center",
//     render: (v: boolean) => (v ? <span className={styles.file}>▣</span> : null),
//   },
//   { title: "요청담당자", dataIndex: "requester", width: 85, align: "center" },
//   { title: "요청일자", dataIndex: "date", width: 100, align: "center" },
//   { title: "접수담당자", dataIndex: "receiver", width: 85, align: "center" },
//   { title: "처리담당자", dataIndex: "handler", width: 85, align: "center" },
//   { title: "처리완료건수", dataIndex: "count", width: 100, align: "center" },
// ];
// export default function SamplePage() {
//   const [filter, setFilter] = useState(defaults);
//   const [rows, setRows] = useState(initialRows);
//   const [results, setResults] = useState(initialRows);
//   const [detail, setDetail] = useState<Row>({ ...initialRows[0] });
//   const [checked, setChecked] = useState<string[]>([initialRows[0].work]);
//   const change = (key: keyof typeof defaults, value: string) =>
//     setFilter((old) => ({ ...old, [key]: value }));
//   const edit = (patch: Partial<Row>) =>
//     setDetail((old) => ({ ...old, ...patch }));
//   const choose = (row: Row) => {
//     setDetail({ ...row });
//     setChecked(row.work ? row.work.split(",") : []);
//   };
//   const search = () =>
//     setResults(
//       rows.filter(
//         (r) =>
//           (filter.kind === "전체" ||
//             (filter.kind === "첨부있음" ? r.attachment : !r.attachment)) &&
//           (filter.status === "전체" || r.status === filter.status) &&
//           (filter.category === "전체" || r.category === filter.category) &&
//           (filter.work === "전체" || r.work.split(",").includes(filter.work)) &&
//           (!filter.from || r.date >= filter.from) &&
//           (!filter.to || r.date <= filter.to),
//       ),
//     );
//   const reset = () => {
//     setFilter(defaults);
//     setResults(rows);
//   };
//   const register = () => {
//     setDetail({
//       id: Math.max(...rows.map((r) => r.id), 0) + 1,
//       category: "문의",
//       status: "접수",
//       title: "",
//       attachment: false,
//       requester: "테스트 사용자",
//       date: dayjs().format("YYYY-MM-DD"),
//       receiver: "",
//       handler: "",
//       count: "처리완료 0건",
//       work: "",
//       due: "",
//       description: "",
//     });
//     setChecked([]);
//   };
//   const save = () => {
//     if (!detail.title.trim()) return;
//     const row = { ...detail, work: checked.join(",") };
//     const next = [row, ...rows.filter((r) => r.id !== row.id)].sort(
//       (a, b) => b.id - a.id,
//     );
//     setRows(next);
//     setResults(next);
//   };
//   const select = (key: keyof typeof defaults, values: string[]) => (
//     <Select
//       size="small"
//       value={filter[key]}
//       options={options(["전체", ...values])}
//       onChange={(v) => change(key, v)}
//     />
//   );
//   const date = (value: string, onChange: (v: string) => void) => (
//     <DatePicker
//       size="small"
//       value={value ? dayjs(value) : null}
//       format="YYYY-MM-DD"
//       onChange={(v) => onChange(v ? v.format("YYYY-MM-DD") : "")}
//     />
//   );
//   return (
//     <section className={styles.page}>
//       {/* 화면 제목 및 공통 버튼 */}
//       <div className={styles.heading}>
//         <h1>운영유지보수 처리내역</h1>

//         <div className={styles.actions}>
//           <Button size="small" onClick={reset}>
//             조건초기화
//           </Button>

//           <Button size="small" type="primary" onClick={search}>
//             조회
//           </Button>
//         </div>
//       </div>

//       {/* 조회 조건 */}
//       <div className={styles.filter}>
//         <label>구분</label>
//         {select("kind", ["첨부있음", "첨부없음"])}

//         <label>상태</label>
//         {select("status", ["접수", "진행", "완료"])}

//         <label>요청구분</label>
//         {select("category", ["문의", "개선", "기타"])}

//         <label>요청기간</label>
//         <div className={styles.dates}>
//           {date(filter.from, (v) => change("from", v))}
//           <span>~</span>
//           {date(filter.to, (v) => change("to", v))}
//         </div>

//         <label>업무구분</label>
//         {select("work", workTypes)}
//       </div>

//       {/* 조회 결과 */}
//       <div className={styles.gridHeading}>
//         <h2>처리내역</h2>

//         <span className={styles.count}>
//           총 <strong>{results.length.toLocaleString()}</strong>건
//         </span>
//       </div>

//       {/* 조회 결과 테이블 */}
//       <div className={styles.grid}>
//         <Table<Row>
//           size="small"
//           bordered
//           rowKey="id"
//           pagination={false}
//           columns={columns}
//           dataSource={results}
//           scroll={{ x: 1055, y: 230 }}
//           rowClassName={(r) => (r.id === detail.id ? styles.selected : "")}
//           onRow={(r) => ({
//             onClick: () => choose(r),
//           })}
//         />
//       </div>

//       {/* 상세 영역 제목 */}
//       <div className={styles.detailHeading}>
//         <h2>개선요청</h2>

//         <div className={styles.actions}>
//           <Button size="small" onClick={register}>
//             등록
//           </Button>

//           <Button
//             size="small"
//             type="primary"
//             onClick={save}
//             disabled={!detail.title.trim()}
//           >
//             수정
//           </Button>
//         </div>
//       </div>

//       {/* 상세 입력 영역 */}
//       <div className={styles.detail}>
//         <label>제목</label>
//         <div className={styles.field}>
//           <Input
//             size="small"
//             value={detail.title}
//             onChange={(e) => edit({ title: e.target.value })}
//           />
//         </div>

//         <label>요청담당자</label>
//         <div className={styles.field}>
//           <Input size="small" value={detail.requester} readOnly />
//         </div>

//         <label>업무구분</label>
//         <div className={styles.field}>
//           <Checkbox.Group
//             className={styles.checks}
//             options={workTypes}
//             value={checked}
//             onChange={(v) => setChecked(v.map(String))}
//           />
//         </div>

//         <label>요청구분</label>
//         <div className={styles.field}>
//           <Select
//             size="small"
//             value={detail.category}
//             code="A0003"
//             onChange={(v) => edit({ category: v })}
//           />
//         </div>

//         <label>요청일자</label>
//         <div className={styles.field}>
//           <div className={styles.dates}>
//             {date(detail.date, (v) => edit({ date: v }))}

//             <label className={styles.inlineLabel}>완료희망일자</label>

//             {date(detail.due, (v) => edit({ due: v }))}
//           </div>
//         </div>

//         <label>진행상태</label>
//         <div className={styles.field}>
//           <Select
//             size="small"
//             value={detail.status}
//             options={options(["접수", "진행", "완료"])}
//             onChange={(v) => edit({ status: v })}
//           />
//         </div>

//         <label>요청내용</label>
//         <div className={`${styles.field} ${styles.fullField}`}>
//           <Input.TextArea
//             className={styles.description}
//             value={detail.description}
//             onChange={(e) => edit({ description: e.target.value })}
//             rows={5}
//           />
//         </div>
//       </div>
//     </section>
//   );
// }

function SamplePage() {
  return (
    <div>
      <h2>중진공 차세대 업무시스템</h2>
      <p>Dashboard 포털 화면입니다.</p>
    </div>
  );
}

export default SamplePage;
