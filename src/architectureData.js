import { projects, games } from "./portfolio";

export const systems = [
  { id: "tobi", name: "TOBi", project: projects[4] },
  { id: "ha", name: "Hazelcast", project: projects[2] },
  { id: "tests", name: "E2E", project: projects[0] },
  { id: "agents", name: "TARS", project: projects[1] },
  { id: "cloviz", name: "Cloviz", project: games[0] },
  { id: "fusion", name: "Fusion Dungeon", project: games[1] },
  { id: "web", name: "React → Next.js", project: projects[3] },
  { id: "ci", name: "Jenkins", project: projects[5] },
];

export const contributions = {
  tobi: {
    tr: "TOBi’de arıza kaydını sorgulama ve yeniden açma akışlarını geliştirdim. Kullanıcı etkileşimlerinin takibi üzerinde çalıştım.",
    en: "I built TOBi’s ticket lookup and reopening flows and worked on interaction tracking.",
  },
  voice: {
    tr: "TOBi’nin sesli asistanında konuşma tanıma, sesi metne ve metni sese dönüştürme akışları üzerinde çalıştım.",
    en: "I worked on speech recognition, speech-to-text and text-to-speech flows for TOBi’s voice assistant.",
  },
  ha: {
    tr: "TOBi’nin sohbet ve sesli yanıt servislerinde önbelleği Redis’ten Hazelcast’e taşıdık. Bir konum devre dışı kaldığında diğerlerinin devam edebilmesi için çoklu konum desteği ekledik.",
    en: "We moved the chat and voice caches from Redis to Hazelcast and added multi-site support for failover.",
  },
  tests: {
    tr: "Excel’den senaryoları alan, testleri paralel çalıştıran ve yanıtları doğrulayan aracı geliştirdim. TOBi regresyon testleri yaklaşık dört kat hızlandı.",
    en: "I built a tool to import Excel scenarios, run them in parallel and verify replies. TOBi regression runs became about four times faster.",
  },
  agents: {
    tr: "TARS pilot ekibinde kaynak koddan doküman oluşturan ve derleme hatalarını analiz eden ajanlar geliştirdim.",
    en: "On the TARS pilot team, I built agents that generate documentation from source code and analyze build failures.",
  },
  cloviz: {
    tr: "Cloviz’de Spring Boot ve WebSocket ile özel odalar, hızlı eşleşme ve bağlantı koptuğunda oyuna geri dönme özelliklerini geliştirdim.",
    en: "I used Spring Boot and WebSocket to implement private rooms, quick matches and reconnection in Cloviz.",
  },
  fusion: {
    tr: "Fusion Dungeon’da Unity ve C# ile iki kahramanın birleşip ayrılabildiği oyun mekaniğini geliştirdim. Şema örnek bir düşman davranışını gösteriyor.",
    en: "I built the hero fusion and split mechanic in Unity and C#. The diagram illustrates an example enemy behavior.",
  },
  web: {
    tr: "TOBi arayüzünün React’ten Next.js’e geçişini yönettim. Sohbet ve sesli yanıt akışlarını iki arayüzde de denemek için bir simülatör geliştirdim.",
    en: "I led TOBi’s React to Next.js migration and built a simulator to test chat and voice flows in both interfaces.",
  },
  ci: {
    tr: "Node.js güncellemeleri, bağımlılık kontrolleri ve Jenkins ile derleme süreçlerinin iyileştirilmesi üzerinde çalıştım.",
    en: "I worked on Node.js upgrades, dependency checks and improvements to Jenkins build pipelines.",
  },
};

export function initialOptions(tr) {
  return {
    message: tr ? "Arıza kaydım ne durumda?" : "What is my ticket status?",
    online: [true, true, true],
    alternate: false,
    distance: 4,
  };
}

export function buildSimulation(id, tr, options) {
  const t = (a, b) => (tr ? a : b);
  const { alternate: alt, online, distance, message } = options;
  const n = (title, description) => ({ title, description });
  const step = (nodes, log) => ({ nodes: [nodes].flat(), log });
  const pipeline = (nodes, logs, extra = {}) => ({
    nodes,
    frames: logs.map((log, i) => step(i, log)),
    ...extra,
  });
  switch (id) {
    case "ha": {
      const active = online.map((up, i) => (up ? i + 2 : null)).filter(Boolean);
      const count = active.length;
      const load = online.map((up, i) =>
        up ? Math.floor(120 / count) + (active.indexOf(i + 2) < 120 % count ? 1 : 0) : 0,
      );
      return {
        layout: "fan",
        load,
        nodes: [
          n(
            "TOBi",
            t(
              "Sohbet ve sesli yanıt kanallarından gelen oturum isteklerini temsil eder.",
              "Represents session requests from chat and voice channels.",
            ),
          ),
          n(
            "Hazelcast",
            t(
              "Dağıtık önbellek oturum bilgisini tutar. Demo, istekleri açık konumlara eşit paylaştırır.",
              "The distributed cache keeps session data. This demo divides traffic evenly between available sites.",
            ),
          ),
          ...load.map((value, i) =>
            n(
              "Site 0" + (i + 1),
              !online[i]
                ? t(
                    "Devre dışı. Bu konuma yeni istek gitmiyor.",
                    "Offline. No new requests go to this site.",
                  )
                : t(
                    "Bu konuma 120 örnek isteğin " + value + " tanesi yönlendiriliyor.",
                    value + " of 120 sample requests are routed to this site.",
                  ),
            ),
          ),
        ],
        frames: [
          step(0, t("120 örnek oturum isteği alındı.", "Received 120 sample session requests.")),
          step(1, t(count + " / 3 konum erişilebilir.", count + " of 3 sites are reachable.")),
          step(
            active,
            count
              ? t(
                  "120 istek dağıtıldı. Konum başına " + 120 / count + " istek.",
                  "120 requests routed. " + 120 / count + " per available site.",
                )
              : t(
                  "Açık konum yok. 120 istek bekliyor.",
                  "No sites available. 120 requests are waiting.",
                ),
          ),
        ],
      };
    }
    case "tests":
      return {
        layout: "parallel",
        toggle: t("Karttaki düğmeyi gizle", "Hide the card button"),
        nodes: [
          n(
            "Excel",
            t("Örnek tablodan iki senaryo okunur.", "Read two cases from a sample sheet."),
          ),
          n(
            t("Sohbet", "Chat"),
            t(
              "İlk senaryo örnek mesajı beklenen yanıtla karşılaştırır.",
              "Compare a sample chat reply against the expected text.",
            ),
          ),
          n(
            t("Kart", "Card"),
            t(
              "İkinci senaryo karttaki düğmenin görünürlüğünü kontrol eder.",
              "Check whether a card action is visible.",
            ),
          ),
          n(
            t("Kontrol", "Check"),
            t(
              "Sohbet yanıtı ile kart testi ayrı ayrı doğrulanır.",
              "Validate the reply and card independently.",
            ),
          ),
          n(
            t("Rapor", "Report"),
            t(
              "Başarılı ve başarısız kontrolleri tek özette topla.",
              "Collect passing and failing checks in a single report.",
            ),
          ),
        ],
        frames: [
          step(0, t("İki senaryo yüklendi.", "Two test cases loaded.")),
          step([1, 2], t("İki test aynı anda çalışıyor.", "Both tests are running in parallel.")),
          step(
            3,
            alt
              ? t("Mesaj eşleşti. Kartta düğme eksik.", "Chat matched. Card button missing.")
              : t("Mesaj ve düğme beklenen değerlerle eşleşti.", "The message and button match."),
          ),
          step(
            4,
            alt
              ? t("1 / 2 geçti. Kart testi başarısız.", "1 of 2 passed. Card check failed.")
              : t("2 / 2 geçti. Hata bulunmadı.", "2 of 2 passed. No failures."),
          ),
        ],
        failed: alt ? [2, 4] : [],
      };
    case "agents":
      return pipeline(
        [
          n(
            t("İstek", "Request"),
            t("Bir geliştirme görevi seçilir.", "Select a development task."),
          ),
          n("TARS", t("Görev, uzman ajana yönlendirilir.", "Route the job to a specialist agent.")),
          n(
            alt ? "Build Analyzer" : "Code to Docs",
            alt
              ? t(
                  "Örnek derleme çıktısındaki ilk hatayı bulur.",
                  "Locate the first error in the sample build log.",
                )
              : t(
                  "Fonksiyon adını ve parametreleri okur.",
                  "Read a function name and its parameters.",
                ),
          ),
          n(
            t("Analiz", "Analysis"),
            t(
              "Ajan eldeki örnekten bir açıklama veya öneri çıkarır.",
              "Extract a description or recommendation from the example.",
            ),
          ),
          n(
            t("Çıktı", "Output"),
            t(
              "Geliştirici sonucu inceler ve kullanmaya karar verir.",
              "The developer reviews the result before using it.",
            ),
          ),
        ],
        alt
          ? [
              t("Örnek derleme günlüğü alındı.", "Sample build log received."),
              "TARS → Build Analyzer",
              "Error · Missing module: ui-kit",
              t("Bağımlılık bulunamadı.", "Dependency not found."),
              t(
                "ui-kit bağımlılığını ve sürümünü kontrol et.",
                "Check the ui-kit dependency and version.",
              ),
            ]
          : [
              t("Doküman isteği alındı.", "Documentation request received."),
              "TARS → Code to Documentation",
              "getRoom(id)",
              t("Oda kimliği → oda", "Room ID → room"),
              t(
                "getRoom(id) belirtilen kimliğe sahip odayı getirir.",
                "getRoom(id) returns the room with the specified ID.",
              ),
            ],
        { toggle: t("Derleme hatasını incele", "Analyze a build failure") },
      );
    case "cloviz":
      return pipeline(
        [
          n(
            t("Oyuncu A", "Player A"),
            t("Sırası gelen oyuncu kart çeker.", "The active player draws a card."),
          ),
          n(
            "WebSocket",
            t(
              "Sürekli bağlantı, hamleyi oyun servisine iletir.",
              "A persistent connection carries the move to the game service.",
            ),
          ),
          n(
            "Spring Boot",
            t(
              "Sunucu sıra ve hamle kurallarını kontrol eder.",
              "The server checks turn order and move rules.",
            ),
          ),
          n(
            t("Oyun odası", "Room"),
            t(
              "Odanın durumu güncellenir. Gizli kartlar diğer oyuncuya gönderilmez.",
              "Update room state without disclosing private cards.",
            ),
          ),
          n(
            t("Oyuncu B", "Player B"),
            t(
              "İkinci oyuncu son durumu bağlantı üzerinden alır.",
              "The other player receives the latest state.",
            ),
          ),
        ],
        [
          t("Oyuncu A bir kart çekti.", "Player A drew a card."),
          "WebSocket → drawCard()",
          t("Hamle geçerli. Sıra B’ye geçti.", "Move accepted. Player B is next."),
          alt
            ? t("B çevrimdışı. Oda son durumu sakladı.", "B disconnected. Room state retained.")
            : t("Oda güncellemesi yayımlandı.", "Room update broadcast."),
          alt
            ? t(
                "B yeniden bağlandı ve son durumu aldı.",
                "B reconnected and received the latest state.",
              )
            : t("B’nin ekranında sıra göstergesi güncellendi.", "B’s turn indicator updated."),
        ],
        { toggle: t("B’nin bağlantısını kes", "Disconnect player B") },
      );
    case "fusion": {
      const melee = distance <= 3;
      return {
        layout: "fork",
        nodes: [
          n(
            t("Kahraman", "Hero"),
            t(
              "Kaydırıcı ile örnek sahnedeki mesafeyi değiştir.",
              "Change the distance in the sample scene.",
            ),
          ),
          n(
            t("Algılama", "Sensing"),
            t(
              "Düşman ile kahraman arasındaki mesafeyi ölç.",
              "Measure the distance between the enemy and hero.",
            ),
          ),
          n(
            t("Karar", "Decision"),
            t(
              "Bu örnekte düşman 3 metre veya daha yakınsa saldırır.",
              "The enemy attacks within 3 metres in this example.",
            ),
          ),
          n(
            t("Saldır", "Attack"),
            t(
              "Yakındaki hedefe saldırı animasyonu başlar.",
              "Trigger the attack animation for a nearby target.",
            ),
          ),
          n(
            t("Takip et", "Pursue"),
            t(
              "Düşman hedefe yaklaşır ve mesafeyi tekrar ölçer.",
              "Move toward the hero and check the distance again.",
            ),
          ),
        ],
        frames: [
          step(0, t("Kahramanın konumu alındı.", "Hero located.")),
          step(1, t("Mesafe · ", "Distance · ") + distance + " m"),
          step(2, distance + (melee ? " ≤ 3 m" : " > 3 m")),
          step(
            melee ? 3 : 4,
            melee
              ? t("Menzil içinde. Düşman saldırıyor.", "In range. The enemy attacks.")
              : t("Menzil dışında. Düşman yaklaşıyor.", "Out of range. The enemy moves closer."),
          ),
        ],
      };
    }
    case "voice":
      return pipeline(
        [
          n(
            t("Ses", "Audio"),
            t(
              "Önceden belirlenmiş bir örnek kullanılır. Mikrofon açılmaz.",
              "A fixed sample is used. No microphone access.",
            ),
          ),
          n("STT", t("Konuşma metne dönüştürülür.", "Convert speech into text.")),
          n(
            "TOBi",
            t("Örnek metinden amaç çıkarılır.", "Identify the intent of the example utterance."),
          ),
          n(
            "TTS",
            t("Metin, okunacak yanıta dönüştürülür.", "Prepare the response for speech synthesis."),
          ),
          n(
            t("Yanıt", "Reply"),
            t(
              "Yanıtın kısa ve anlaşılır olması hedeflenir.",
              "Keep the spoken reply short and clear.",
            ),
          ),
        ],
        [
          t("Örnek sesli arama başladı.", "Sample voice call started."),
          alt
            ? t("Tekrar söyler misin?", "Could you repeat that?")
            : t("Kaydım ne durumda?", "What is my ticket status?"),
          alt ? "repeat" : "ticket.status",
          t("Örnek yanıt hazırlandı.", "Sample response prepared."),
          t("204 numaralı kaydınız çözüldü.", "Ticket 204 is resolved."),
        ],
        { toggle: t("Yanıtı tekrarlat", "Ask to repeat") },
      );
    case "web":
      return pipeline(
        [
          n(
            t("Simülatör", "Simulator"),
            t(
              "Aynı senaryo iki arayüzde de denenebilir.",
              "Run the same case in either interface.",
            ),
          ),
          n(
            "WebSocket",
            t("Temsili konuşma olayı taşınır.", "Carry a simulated conversation event."),
          ),
          n(
            alt ? "React" : "Next.js",
            t("Seçilen arayüz mesajı ekrana yansıtır.", "The selected client renders the message."),
          ),
          n(
            t("Kontrol", "Check"),
            t("Mesaj ve eylem düğmeleri karşılaştırılır.", "Compare messages and actions."),
          ),
          n(
            t("Sonuç", "Result"),
            t(
              "Geçiş öncesi ve sonrası aynı davranış aranır.",
              "Check consistent behavior before and after migration.",
            ),
          ),
        ],
        [
          t("Sohbet senaryosu seçildi.", "Chat scenario selected."),
          "WebSocket → message",
          alt ? "React" : "Next.js",
          t("Mesaj ve iki düğme göründü.", "Message and two buttons displayed."),
          t("Örnek senaryo geçti.", "Sample scenario passed."),
        ],
        { toggle: t("Eski React arayüzünü dene", "Use the legacy React client") },
      );
    case "ci":
      return pipeline(
        [
          n(t("Kod", "Code"), t("Örnek değişiklik kuyruğa alınır.", "Queue a sample revision.")),
          n(
            t("Paketler", "Packages"),
            t("Kullanılan paket sürümleri listelenir.", "List dependency versions."),
          ),
          n(
            t("İnceleme", "Review"),
            t("Bağımlılık kontrolü yapılır.", "Run the dependency check."),
          ),
          n(
            "Jenkins",
            t(
              "Kontrol sonucuna göre işlem ilerletilir veya durdurulur.",
              "Continue or stop based on the check.",
            ),
          ),
          n(
            "CI/CD",
            t(
              "Sadece tüm kontrolleri geçen örnek sürüm hazır sayılır.",
              "Only a passing build is marked ready.",
            ),
          ),
        ],
        [
          t("Değişiklik alındı.", "Revision received."),
          t("Paket listesi okundu.", "Packages loaded."),
          alt ? t("Sürüm uyumsuz.", "Version mismatch.") : t("Sürümler uyumlu.", "Versions match."),
          alt
            ? t("Derleme durduruldu.", "Build stopped.")
            : t("Derleme tamamlandı.", "Build complete."),
          alt
            ? t("Yeni sürüm beklemede.", "Release on hold.")
            : t("Örnek sürüm hazır.", "Sample release ready."),
        ],
        {
          toggle: t("Uyumsuz sürüm kullan", "Simulate a version mismatch"),
          failed: alt ? [2, 3, 4] : [],
        },
      );
    default: {
      const reopen = /yeniden|tekrar|reopen/i.test(message);
      const known = reopen || /ar[iı]za|ticket|kay[ıi]t|kayd|status|durum/i.test(message);
      return pipeline(
        [
          n(
            t("Mesaj", "Message"),
            t(
              "Kullanıcının yazdığı örnek metin cihazda işlenir.",
              "Process the sample message on this device.",
            ),
          ),
          n(
            "TOBi",
            t(
              "Demoda anahtar kelimeler sorgulama veya yeniden açma niyetini belirler.",
              "Keywords identify a lookup or reopen request in this demo.",
            ),
          ),
          n(
            "Spring Boot",
            t(
              "Örnek servis kayıt durumunu okur veya değiştirir.",
              "The illustrative service reads or updates the ticket.",
            ),
          ),
          n(
            "Kafka",
            t(
              "Bu temsili akışta etkileşim olayı diğer bileşenlere iletilir.",
              "Relay an interaction event to other components in this illustration.",
            ),
          ),
          n(
            t("Yanıt", "Reply"),
            t(
              "Sonuç ziyaretçiye bir sohbet mesajı olarak gösterilir.",
              "Return the result as a chat message.",
            ),
          ),
        ],
        [
          message,
          known ? (reopen ? "ticket.reopen" : "ticket.status") : "fallback",
          known
            ? reopen
              ? "reopen(204)"
              : "lookup(204)"
            : t("Kayıt işlemi yapılmadı.", "No ticket operation."),
          "event · " + (known ? "ticket.interaction" : "unmatched"),
          known
            ? reopen
              ? t("204 numaralı örnek kayıt yeniden açıldı.", "Sample ticket 204 reopened.")
              : t("204 numaralı örnek kayıt çözüldü.", "Sample ticket 204 is resolved.")
            : t(
                "“Arıza kaydım ne durumda?” diye sorabilirsin.",
                "Try asking “What is my ticket status?”",
              ),
        ],
      );
    }
  }
}
