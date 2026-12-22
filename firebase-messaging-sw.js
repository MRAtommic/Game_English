/* Background FCM Push Notification Service Worker for Baklae English */
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");

self.addEventListener("notificationclick", function (event) {
  event.notification.close();
  var targetUrl = (event.notification.data && event.notification.data.url) || "https://mratommic.github.io/Game_English/";
  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then(function (windowClients) {
      for (var i = 0; i < windowClients.length; i++) {
        var client = windowClients[i];
        if (client.url.indexOf("Game_English") !== -1 && "focus" in client) {
          return client.focus();
        }
      }
      if (clients.openWindow) return clients.openWindow(targetUrl);
    })
  );
});

self.addEventListener("push", function (event) {
  if (!event.data) return;
  try {
    var payload = event.data.json();
    var notif = payload.notification || payload.data || {};
    var title = notif.title || "ได้เวลาฝึกภาษาอังกฤษ 10 นาทีกับบักแหล่แล้ว!";
    var options = {
      body: notif.body || "เข้ามาเก็บแผนเรียนวันนี้และรักษาไฟต่อเนื่องกันครับ",
      icon: "./assets/icons/icon-192.png",
      badge: "./assets/icons/icon-192.png",
      data: { url: notif.url || "https://mratommic.github.io/Game_English/" }
    };
    event.waitUntil(self.registration.showNotification(title, options));
  } catch (e) {}
});
