from pathlib import Path

import torch
from torch import nn
from torch.utils.data import DataLoader, Subset
from torchvision.datasets import ImageFolder
from torchvision.models import MobileNet_V3_Small_Weights, mobilenet_v3_small

HERE = Path(__file__).parent
torch.manual_seed(42)

weights = MobileNet_V3_Small_Weights.DEFAULT
data = ImageFolder(HERE / "leaf_data", transform=weights.transforms())
# Two answers only: a folder with "healthy" in its name is healthy, all others are not
CLASSES = ["healthy", "not_healthy"]
to_two = [0 if "healthy" in c.lower() else 1 for c in data.classes]

# At most 500 photos from each folder, so no crop dominates
picked, count = [], {}
for i in torch.randperm(len(data)).tolist():
    c = data.targets[i]
    if count.get(c, 0) < 500:
        count[c] = count.get(c, 0) + 1
        picked.append(i)
print("Folders:", data.classes, "| Images used:", len(picked))

model = mobilenet_v3_small(weights=weights)
head = model.classifier[-1] = nn.Linear(model.classifier[-1].in_features, 2)
body = nn.Sequential(model.features, model.avgpool, nn.Flatten(), *model.classifier[:-1])
body.eval()

# Run every image through the pretrained network once
features, labels = [], []
with torch.no_grad():
    for i, (x, y) in enumerate(DataLoader(Subset(data, picked), batch_size=32)):
        features.append(body(x))
        labels.append(torch.tensor([to_two[c] for c in y.tolist()]))
        print(f"\rReading images: {min((i + 1) * 32, len(picked))}/{len(picked)}", end="")
X, y = torch.cat(features), torch.cat(labels)

order = torch.randperm(len(y))
cut = int(0.8 * len(y))
train, test = order[:cut], order[cut:]

# Train only the last layer, giving both answers equal weight
balance = len(train) / (2 * torch.bincount(y[train], minlength=2).float())
opt = torch.optim.Adam(head.parameters(), lr=0.003)
for epoch in range(200):
    opt.zero_grad()
    nn.functional.cross_entropy(head(X[train]), y[train], weight=balance).backward()
    opt.step()

with torch.no_grad():
    pred = head(X[test]).argmax(1)
print("\nTest accuracy:", round((pred == y[test]).float().mean().item(), 4))
for i, name in enumerate(CLASSES):
    mask = y[test] == i
    print(f"  {name}: {int((pred[mask] == i).sum())}/{int(mask.sum())}")

(HERE.parent / "models").mkdir(exist_ok=True)
torch.save({"classes": CLASSES, "state": model.state_dict()},
           HERE.parent / "models" / "leaf_model.pt")
print("Saved leaf_model.pt")
