"use client";
import { useState, useEffect } from "react";

export default function Page() {
  const [tab, setTab] = useState("home");
  const [members, setMembers] = useState<any[]>([]);
  const [attendance, setAttendance] = useState<any[]>([]);
  const [bible, setBible] = useState<any[]>([]);
  const [offering, setOffering] = useState<any[]>([]);

  const [name, setName] = useState("");
  const [chapters, setChapters] = useState("");
  const [amount, setAmount] = useState("");

  useEffect(() => {
    const data = localStorage.getItem("churchapp");
    if (data) {
      const parsed = JSON.parse(data);
      setMembers(parsed.members || []);
      setAttendance(parsed.attendance || []);
      setBible(parsed.bible || []);
      setOffering(parsed.offering || []);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "churchapp",
      JSON.stringify({ members, attendance, bible, offering })
    );
  }, [members, attendance, bible, offering]);

  function addMember() {
    if (!name) return;
    setMembers([...members, { id: Date.now(), name }]);
    setName("");
  }

  function addAttendance(id: number) {
    setAttendance([...attendance, { id: Date.now(), member: id }]);
  }

  function addBible(id: number) {
    if (!chapters) return;
    setBible([...bible, { id: Date.now(), member: id, chapters: Number(chapters) }]);
    setChapters("");
  }

  function addOffering(id: number) {
    if (!amount) return;
    setOffering([...offering, { id: Date.now(), member: id, amount: Number(amount) }]);
    setAmount("");
  }

  function getName(id: number) {
    const m = members.find((x) => x.id === id);
    return m ? m.name : "";
  }

  return (
    <div style={{ maxWidth: 420, margin: "auto", fontFamily: "sans-serif" }}>
      <h1>교회 기록 앱</h1>

      <div style={{ display: "flex", gap: 10 }}>
        <button onClick={() => setTab("home")}>홈</button>
        <button onClick={() => setTab("attendance")}>출석</button>
        <button onClick={() => setTab("bible")}>성경</button>
        <button onClick={() => setTab("offering")}>헌금</button>
      </div>

      {tab === "home" && (
        <div>
          <h3>회원 수</h3>
          {members.length}

          <h3>최근 출석</h3>
          {attendance.slice(-5).map((a) => (
            <div key={a.id}>{getName(a.member)}</div>
          ))}
        </div>
      )}

      {tab === "attendance" && (
        <div>
          <h2>출석 기록</h2>
          {members.map((m) => (
            <div key={m.id}>
              {m.name}{" "}
              <button onClick={() => addAttendance(m.id)}>출석</button>
            </div>
          ))}
        </div>
      )}

      {tab === "bible" && (
        <div>
          <h2>성경 읽기</h2>
          <input
            placeholder="읽은 장수"
            value={chapters}
            onChange={(e) => setChapters(e.target.value)}
          />
          {members.map((m) => (
            <div key={m.id}>
              {m.name}{" "}
              <button onClick={() => addBible(m.id)}>기록</button>
            </div>
          ))}
        </div>
      )}

      {tab === "offering" && (
        <div>
          <h2>헌금</h2>
          <input
            placeholder="금액"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          {members.map((m) => (
            <div key={m.id}>
              {m.name}{" "}
              <button onClick={() => addOffering(m.id)}>헌금 기록</button>
            </div>
          ))}
        </div>
      )}

      <h2>회원 등록</h2>
      <input
        placeholder="이름"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button onClick={addMember}>추가</button>
    </div>
  );
}