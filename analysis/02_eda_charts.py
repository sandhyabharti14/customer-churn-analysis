import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns
import os

df = pd.read_excel("analysis/Telco_customer_churn.xlsx")
df.columns = df.columns.str.strip()
os.makedirs("analysis/charts", exist_ok=True)

# ── Global theme ──────────────────────────────────────────
BACKGROUND = "#F8F9FA"
PRIMARY     = "#1A1A2E"
ACCENT      = "#E74C3C"
GREEN       = "#27AE60"
BLUE        = "#2980B9"
PURPLE      = "#8E44AD"
ORANGE      = "#E67E22"

def style_axis(ax, title, xlabel, ylabel):
    ax.set_title(title, fontsize=15, fontweight="bold", color=PRIMARY, pad=15)
    ax.set_xlabel(xlabel, fontsize=11, color=PRIMARY)
    ax.set_ylabel(ylabel, fontsize=11, color=PRIMARY)
    ax.tick_params(colors=PRIMARY)
    ax.spines["top"].set_visible(False)
    ax.spines["right"].set_visible(False)
    for spine in ["left", "bottom"]:
        ax.spines[spine].set_color("#CCCCCC")

# Clean data
df["Total Charges"] = pd.to_numeric(df["Total Charges"], errors="coerce")
df["Churn Label"] = df["Churn Label"].str.strip()

# ── Chart 1: Churn Distribution ───────────────────────────
fig, ax = plt.subplots(figsize=(7, 5), facecolor=BACKGROUND)
ax.set_facecolor(BACKGROUND)
counts = df["Churn Label"].value_counts()
colors = [GREEN, ACCENT]
bars = ax.bar(counts.index, counts.values, color=colors,
              edgecolor="white", linewidth=1.5, width=0.4)
for bar, val in zip(bars, counts.values):
    ax.text(bar.get_x() + bar.get_width()/2,
            bar.get_height() + 50,
            f"{val:,}", ha="center", fontsize=12,
            fontweight="bold", color=PRIMARY)
style_axis(ax, "Customer Churn Distribution",
           "Churn Status", "Number of Customers")
ax.set_ylim(0, counts.max() * 1.15)
plt.tight_layout()
plt.savefig("analysis/charts/01_churn_distribution.png",
            dpi=150, bbox_inches="tight", facecolor=BACKGROUND)
plt.close()
print("Chart 1 saved ✓")

# ── Chart 2: Churn by Contract Type ──────────────────────
fig, ax = plt.subplots(figsize=(8, 5), facecolor=BACKGROUND)
ax.set_facecolor(BACKGROUND)
contract_churn = df.groupby("Contract")["Churn Label"].apply(
    lambda x: (x == "Yes").sum() / len(x) * 100
).sort_values(ascending=False)
bar_colors = [ACCENT if v >= 40 else ORANGE if v >= 10 else GREEN
              for v in contract_churn]
bars = ax.bar(contract_churn.index, contract_churn.values,
              color=bar_colors, edgecolor="white",
              linewidth=1.5, width=0.4)
for bar, val in zip(bars, contract_churn.values):
    ax.text(bar.get_x() + bar.get_width()/2,
            bar.get_height() + 0.5,
            f"{val:.1f}%", ha="center", fontsize=11,
            fontweight="bold", color=PRIMARY)
style_axis(ax, "Churn Rate by Contract Type",
           "Contract Type", "Churn Rate (%)")
ax.set_ylim(0, contract_churn.max() * 1.2)
plt.tight_layout()
plt.savefig("analysis/charts/02_churn_by_contract.png",
            dpi=150, bbox_inches="tight", facecolor=BACKGROUND)
plt.close()
print("Chart 2 saved ✓")

# ── Chart 3: Churn by Internet Service ───────────────────
fig, ax = plt.subplots(figsize=(8, 5), facecolor=BACKGROUND)
ax.set_facecolor(BACKGROUND)
internet_churn = df.groupby("Internet Service")["Churn Label"].apply(
    lambda x: (x == "Yes").sum() / len(x) * 100
).sort_values(ascending=False)
bar_colors = [ACCENT if v >= 40 else ORANGE if v >= 20 else GREEN
              for v in internet_churn]
bars = ax.bar(internet_churn.index, internet_churn.values,
              color=bar_colors, edgecolor="white",
              linewidth=1.5, width=0.4)
for bar, val in zip(bars, internet_churn.values):
    ax.text(bar.get_x() + bar.get_width()/2,
            bar.get_height() + 0.5,
            f"{val:.1f}%", ha="center", fontsize=11,
            fontweight="bold", color=PRIMARY)
style_axis(ax, "Churn Rate by Internet Service Type",
           "Internet Service", "Churn Rate (%)")
ax.set_ylim(0, internet_churn.max() * 1.2)
plt.tight_layout()
plt.savefig("analysis/charts/03_churn_by_internet.png",
            dpi=150, bbox_inches="tight", facecolor=BACKGROUND)
plt.close()
print("Chart 3 saved ✓")

# ── Chart 4: Monthly Charges vs Churn ────────────────────
fig, ax = plt.subplots(figsize=(8, 5), facecolor=BACKGROUND)
ax.set_facecolor(BACKGROUND)
churned = df[df["Churn Label"] == "Yes"]["Monthly Charges"]
retained = df[df["Churn Label"] == "No"]["Monthly Charges"]
ax.hist(retained, bins=30, alpha=0.6, color=GREEN,
        label="Retained", edgecolor="white")
ax.hist(churned, bins=30, alpha=0.6, color=ACCENT,
        label="Churned", edgecolor="white")
ax.legend(fontsize=11)
style_axis(ax, "Monthly Charges Distribution — Churned vs Retained",
           "Monthly Charges ($)", "Number of Customers")
plt.tight_layout()
plt.savefig("analysis/charts/04_monthly_charges.png",
            dpi=150, bbox_inches="tight", facecolor=BACKGROUND)
plt.close()
print("Chart 4 saved ✓")

# ── Chart 5: Churn by Tenure Group ───────────────────────
fig, ax = plt.subplots(figsize=(9, 5), facecolor=BACKGROUND)
ax.set_facecolor(BACKGROUND)
def tenure_group(t):
    if t <= 12: return "0-12 months"
    elif t <= 24: return "13-24 months"
    elif t <= 48: return "25-48 months"
    else: return "49+ months"
df["Tenure Group"] = df["Tenure Months"].apply(tenure_group)
tenure_order = ["0-12 months", "13-24 months",
                "25-48 months", "49+ months"]
tenure_churn = df.groupby("Tenure Group")["Churn Label"].apply(
    lambda x: (x == "Yes").sum() / len(x) * 100
).reindex(tenure_order)
bar_colors = [ACCENT if v >= 40 else ORANGE if v >= 25 else GREEN
              for v in tenure_churn]
bars = ax.bar(tenure_order, tenure_churn.values,
              color=bar_colors, edgecolor="white",
              linewidth=1.5, width=0.5)
for bar, val in zip(bars, tenure_churn.values):
    ax.text(bar.get_x() + bar.get_width()/2,
            bar.get_height() + 0.5,
            f"{val:.1f}%", ha="center", fontsize=11,
            fontweight="bold", color=PRIMARY)
style_axis(ax, "Churn Rate by Customer Tenure",
           "Tenure Group", "Churn Rate (%)")
ax.set_ylim(0, tenure_churn.max() * 1.2)
plt.tight_layout()
plt.savefig("analysis/charts/05_churn_by_tenure.png",
            dpi=150, bbox_inches="tight", facecolor=BACKGROUND)
plt.close()
print("Chart 5 saved ✓")

# ── Chart 6: Churn by Payment Method ─────────────────────
fig, ax = plt.subplots(figsize=(9, 5), facecolor=BACKGROUND)
ax.set_facecolor(BACKGROUND)
payment_churn = df.groupby("Payment Method")["Churn Label"].apply(
    lambda x: (x == "Yes").sum() / len(x) * 100
).sort_values(ascending=False)
bar_colors = [ACCENT if v >= 40 else ORANGE if v >= 20 else GREEN
              for v in payment_churn]
bars = ax.barh(payment_churn.index, payment_churn.values,
               color=bar_colors, edgecolor="white",
               linewidth=1.5)
for bar, val in zip(bars, payment_churn.values):
    ax.text(bar.get_width() + 0.5, bar.get_y() + bar.get_height()/2,
            f"{val:.1f}%", va="center", fontsize=11,
            fontweight="bold", color=PRIMARY)
style_axis(ax, "Churn Rate by Payment Method",
           "Churn Rate (%)", "")
ax.set_xlim(0, payment_churn.max() * 1.25)
plt.tight_layout()
plt.savefig("analysis/charts/06_churn_by_payment.png",
            dpi=150, bbox_inches="tight", facecolor=BACKGROUND)
plt.close()
print("Chart 6 saved ✓")

# ── Key Stats ─────────────────────────────────────────────
print("\n" + "="*50)
print("KEY STATS:")
print("="*50)
total = len(df)
churned_count = (df["Churn Label"] == "Yes").sum()
print(f"Total Customers: {total:,}")
print(f"Churned: {churned_count:,}")
print(f"Churn Rate: {churned_count/total*100:.2f}%")
print(f"Avg Monthly Charges (Churned): "
      f"${df[df['Churn Label']=='Yes']['Monthly Charges'].mean():.2f}")
print(f"Avg Monthly Charges (Retained): "
      f"${df[df['Churn Label']=='No']['Monthly Charges'].mean():.2f}")
print(f"\nAll 6 charts saved in analysis/charts/ ✓")
