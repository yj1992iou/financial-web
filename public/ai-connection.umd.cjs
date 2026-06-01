(function(r) {
    typeof define == "function" && define.amd ? define(r) : r()
}
)(function() {
    "use strict";
    function r(e) {
        "@babel/helpers - typeof";
        return r = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
            return typeof t
        }
        : function(t) {
            return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
        }
        ,
        r(e)
    }
    function m(e, t) {
        if (r(e) !== "object" || e === null)
            return e;
        var o = e[Symbol.toPrimitive];
        if (o !== void 0) {
            var n = o.call(e, t);
            if (r(n) !== "object")
                return n;
            throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return (t === "string" ? String : Number)(e)
    }
    function d(e) {
        var t = m(e, "string");
        return r(t) === "symbol" ? t : String(t)
    }
    function a(e, t, o) {
        return t = d(t),
        t in e ? Object.defineProperty(e, t, {
            value: o,
            enumerable: !0,
            configurable: !0,
            writable: !0
        }) : e[t] = o,
        e
    }
    const p = "IWZ1bmN0aW9uKCl7InVzZSBzdHJpY3QiO2Z1bmN0aW9uIGUoLi4uZSl7Y29uc3R7bG9nOnR9PWNvbnNvbGU7dChgJWNbJHsobmV3IERhdGUpLnRvTG9jYWxlU3RyaW5nKCl9XSVjYCwiY29sb3I6ICNiYWRhNTUiLCIiLC4uLmUpfWZ1bmN0aW9uIHQoZSx0KXtmb3IoY29uc3QgbyBvZiBzZWxmLmFsbFBvcnRzW2VdLnBvcnRzKW8ucG9zdE1lc3NhZ2UodCl9c2VsZi5hbGxQb3J0cz17fSxzZWxmLm9uY29ubmVjdD1mdW5jdGlvbihvKXtjb25zdCBzPW8ucG9ydHNbMF07cy5hZGRFdmVudExpc3RlbmVyKCJtZXNzYWdlIiwoZnVuY3Rpb24obyl7Y29uc3R7YWN0aW9uOm4scGF5bG9hZDpjPXt9fT1vLmRhdGEse2tleTpyLHVybDphfT1jO3N3aXRjaChuKXtjYXNlIm9wZW4iOiFmdW5jdGlvbihvLHMsbil7aWYocyBpbiBzZWxmLmFsbFBvcnRzKXtjb25zdHtwb3J0czp0LGNvbm5lY3Q6bn09c2VsZi5hbGxQb3J0c1tzXTtzd2l0Y2godC5wdXNoKG8pLGUocyxg5LiA5Liq5paw55qEcG9ydOaOpeWFpeivpVNTRSwg6K+lU1NF5b2T5YmN5YWx6L+e5o6lICR7dC5sZW5ndGh9IOS4qnBvcnRgKSxuLnJlYWR5U3RhdGUpe2Nhc2UgRXZlbnRTb3VyY2UuT1BFTjpvLnBvc3RNZXNzYWdlKHt0eXBlOiJvcGVuIn0pO2JyZWFrO2Nhc2UgRXZlbnRTb3VyY2UuQ09OTkVDVElORzpvLnBvc3RNZXNzYWdlKHt0eXBlOiJlcnJvciJ9KX1yZXR1cm59Y29uc3QgYz1uZXcgRXZlbnRTb3VyY2Uobik7c2VsZi5hbGxQb3J0c1tzXT17Y29ubmVjdDpjLHBvcnRzOltvXX0sYy5vbm9wZW49KCk9Pnt0KHMse3R5cGU6Im9wZW4ifSksZShzLCLmiJDlip/lu7rnq4vmlrDnmoRTU0Xov57mjqUiKX0sYy5vbmVycm9yPSgpPT57dChzLHt0eXBlOiJlcnJvciJ9KSxlKHMsIui/nuaOpeWHuumUmSIpfSxjLm9ubWVzc2FnZT1vPT57dChzLHt0eXBlOiJtZXNzYWdlIixkYXRhOm8uZGF0YX0pLGUocywi5o6l5pS25Yiw5paw5raI5oGvOlxuICAiLG8uZGF0YSl9fShzLHIsYSk7YnJlYWs7Y2FzZSJjbG9zZSI6IWZ1bmN0aW9uKHQsbyl7Y29uc3R7Y29ubmVjdDpzLHBvcnRzOm59PXNlbGYuYWxsUG9ydHNbb10sYz1uLmluZGV4T2YodCk7LTEhPT1jJiYobi5zcGxpY2UoYywxKSxlKG8sYOS4gOS4qnBvcnTlt7LlhbPpl60sIOWJqeS9mSAke24ubGVuZ3RofSDkuKpgKSwwPT09bi5sZW5ndGgmJihlKG8sIuaJgOaciXBvcnTlt7LlhbPpl60sIOaWreW8gFNTRei/nuaOpSIpLHMuY2xvc2UoKSxkZWxldGUgc2VsZi5hbGxQb3J0c1tvXSkpfShzLHIpfX0pKSxzLnN0YXJ0KCl9fSgpOwovLyMgc291cmNlTWFwcGluZ1VSTD1pbmRleC1hYTk3ODkxNi5qcy5tYXAK";
    function f() {
        return new SharedWorker("data:application/javascript;base64," + p)
    }
    function y(e, t) {
        const o = document.createElement("a");
        o.href = e;
        const n = new URL(o.href);
        for (const s in t)
            n.searchParams.append(s, t[s]);
        return n.href
    }
    class h {
        constructor(t) {
            a(this, "key", void 0),
            a(this, "port", void 0);
            const {url: o, params: n, onmessage: s, onopen: u= () => {}
            , onerror: G= () => {}
            } = t;
            this.key = JSON.stringify([o, n]);
            const R = y(t.url, n);
            this.port = new f().port,
            window.addEventListener("beforeunload", () => this.close()),
            this.port.onmessage = b => {
                switch (b.data.type) {
                case "open":
                    u();
                    break;
                case "error":
                    G();
                    break;
                case "message":
                    s(b.data.data);
                    break
                }
            }
            ,
            this.port.postMessage({
                action: "open",
                payload: {
                    key: this.key,
                    url: R
                }
            })
        }
        close() {
            this.port.postMessage({
                action: "close",
                payload: {
                    key: this.key
                }
            })
        }
    }
    function S(e) {
        return new h(e)
    }
    function v(e) {
        return {
            all: e = e || new Map,
            on: function(t, o) {
                var n = e.get(t);
                n ? n.push(o) : e.set(t, [o])
            },
            off: function(t, o) {
                var n = e.get(t);
                n && (o ? n.splice(n.indexOf(o) >>> 0, 1) : e.set(t, []))
            },
            emit: function(t, o) {
                var n = e.get(t);
                n && n.slice().map(function(s) {
                    s(o)
                }),
                (n = e.get("*")) && n.slice().map(function(s) {
                    s(t, o)
                })
            }
        }
    }
    function g(e) {
        const t = v(e);
        return t.once = (o, n) => {
            const s = (...u) => {
                t.off(o, s),
                n(...u)
            }
            ;
            t.on(o, s)
        }
        ,
        t
    }
    function l(e, t=null) {
        if (typeof e == "object")
            return e || t;
        try {
            return JSON.parse(e)
        } catch {
            return t
        }
    }
    function Y() {
        const e = l(sessionStorage.getItem("hy-user-info"), {});
        return e.userId = e.userId || "",
        e.userName = e.userName || "",
        e.userToken = e.userToken || "",
        e.userTitle = e.userTitle || "",
        e.systemCode = e.systemCode || "",
        e.sseId = e.sseId || "",
        e
    }
    const W = () => Y().systemCode
      , I = () => `/${W()}`
      , i = l(sessionStorage.getItem("hy-user-info"), {})
      , {log: c} = console;
    function N() {
        const e = {
            sseId: Z(),
            userId: i.userId,
            userName: "userName",
            userNo: "userNo",
            dept: "dept",
            org: "org"
        };
        S({
            url: `${I()}/sysMessage/user/conn`,
            params: e,
            onmessage: t => {
                var o;
                if (t !== "heartbeat") {
                    const n = JSON.parse(t);
                    if (c("sseReceive", n),
                    n.action)
                        switch (n.action) {
                        case "bdChatAI":
                            (o = window.hyEventBus) == null || o.emit(n.data.requestId, n.data);
                            break;
                        default:
                            c("Unknown Message Type")
                        }
                }
            }
            ,
            onopen: () => {
                c("sse---onopen")
            }
            ,
            onerror: (error) => {
                c("sse---error")
            }
        })
    }
    function Z() {
        if (i.sseId)
            return i.sseId;
        const e = Date.now().toString(36) + Math.random().toString(36).substring(2);
        return sessionStorage.setItem("hy-user-info", JSON.stringify({
            ...i,
            sseId: e
        })),
        e
    }
    (function() {
        window.hyEventBus = g(),
        N()
    }
    )()
});
