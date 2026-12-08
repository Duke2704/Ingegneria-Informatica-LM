Biggest ostacle in AI evolution is the "Mobility Penalty", not the AI itself.

1993 - Mobile computing: "regarding of future technological state, mobile systems will be in disadvantage with static systems in terms of computational power."


The problem is **Accurate AI is heavy**. A server GPU is ~40-130 times more powerful than mobile GPU (in terms of TFLOPS)


"Real-Time AI" = < 100ms between availability of sensor data and readiness of the result
100 ms is arbitrary, but compared to human benchmarks it's quite fast.


The tier-1 level (CLOUD) is sometimes more than 100-200ms away from us.
So the solution can be using a tier-2 level: the *Cloudlet*. Which is < 20ms away.


Company "Span" working with NVIDIA to make Cloudlets outside homes.

----

Common CV Tasks - Accuracy under real-time constraints (real-time = < 100ms):
----

Offloading CV Tasks to Edge computing speeds up the required milliseconds to compute.



Takeaway: **mobile AI computing needs Edge offloading in 2026**
----

# "Carry" vs "Find"

depends on the worst case scenario

They have very different business models:

* For carry, the entire cost of the device is borne by the owner. It's a much easier model for people to understand.
* For find, some entity has to guarantee the ubiquity of the resource and has separate cost for infrastructure. It's trickier to understand and to sustain.

Ideally we should drive the cost of find near zero.
Cloud offloading has **zero capex overhead**

---

Every network today behaves bad if we look at latency, because they were developed without thinking at the latency issue.

No interned provider is going to improve the latency (?)
there are two paths:

1) 
2) Someone invests in cloudlets (more likely)


---

# ASICs to the rescue

50x more efficiency than CPU
5x-10x more efficiency than GPU

(Matrix multiplication, Chung et al, 2010)

However, ASIC's design is fundamental in order to make the architecture useful.

---




