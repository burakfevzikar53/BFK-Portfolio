import { expect, test } from "vitest";
import { matchTopic } from "./answers";

test.each([
  ["Vodafone’da ne yapıyor?", "experience", "TOBi"],
  ["What does he do at Vodafone?", "experience", "TOBi"],
  ["Cloviz nedir?", "games", "WebSocket"],
  ["What is Cloviz?", "games", "WebSocket"],
  ["Yapay zekâ projeleri neler?", "projects", "TARS"],
  ["Which AI agents has he built?", "projects", "TARS"],
  ["Burak hangi oyunları geliştirdi?", "games", "Fusion Dungeon"],
  ["Tell me about Fusion Dungeon", "games", "Unity"],
  ["Where can I download his CV?", "contact", "CV"],
  ["Burak'a nasıl ulaşabilirim?", "contact", "hotmail.com"],
  ["Burak kimdir?", "about", "Bloom Games"],
  ["Hangi teknolojileri kullanıyor?", "skills", "Spring Boot"],
  ["Where did he go to university?", "achievements", "Beykent"],
  ["How does the test platform work?", "projects", "Excel"],
])("route %s", (question, target, detail) => {
  const topic = matchTopic(question);
  expect(topic.id).toBe(target);
  for (const answer of Object.values(topic.answer)) expect(answer).toContain(detail);
});

test.each(["Bugün hava nasıl?", "What is the weather like?", "", "12345", "Kahve yapar mısın?"])(
  "reject unknown question %s",
  (question) => {
    expect(matchTopic(question)).toBeNull();
  },
);
