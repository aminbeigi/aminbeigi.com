---
title: You Can't Improve What You Can't See
date: 2026-12-30
---

When I was interning at Atlassian, I was in a small group meeting with a senior principal backend developer. He said that without visibility, you're just shipping blind. How do you know that your improvement to one part of the system didn't cause a regression somewhere else?

That stuck with me. Trying to keep a massive distributed system reliable with weak observability is absurd, but it's common, because observability is usually an afterthought.

Here's a story I made up.

---

Customers can't make payments. The payment service is timing out, so you add a retry. If a payment fails, try again, up to 3 times. Checkout works now. Woohoo!

Two weeks later there are two new bugs open. Some customers are getting charged twice and refunds have become painfully slow.

---

So... what the heck happened?

A timeout doesn't mean the payment failed. It means you stopped waiting for an answer. Some of those payments were still going through, so when you tried again, you charged the customer again.

The retry also gave a struggling service even more work. Refunds use the same service, so they slowed down too.

You couldn't see any of it. A single **trace** would have shown you that 9 of the 10 seconds went on one database query inside the payment service. That's the real bug. It was missing an index. The fix was one line.

So next time someone tells you the system is better now, say "prove it" and see what they open.
