from pathlib import Path

import torch
from torch import nn
from torch.utils.data import DataLoader
from torchvision.datasets import ImageFolder
from torchvision.models import MobileNet_V3_Small_Weights, mobilenet_v3_small

HERE = Path(__file__).parent
torch.manual_seed(42)

weights = MobileNet_V3_Small_Weights.DEFAULT
data = ImageFolder(HERE / "leaf_data", transform=weights.transforms())
print("Images:", len(data), "| Classes:", data.classes)

model = mobilenet_v3_small(weights=weights)
head = model.classifier[-1] = nn.Linear(model.classifier[-1].in_features, len(data.classes))
body = nn.Sequential(model.features, model.avgpool, nn.Flatten(), *model.classifier[:-1])
body.eval()

# Run every image through the pretrained network once
features, labels = [], []
with torch.no_grad():
    for i, (x, y) in enumerate(DataLoader(data, batch_size=32)):
        features.append(body(x))
        labels.append(y)
        print(f"\rReading images: {min((i + 1) * 32, len(data))}/{len(data)}", end="")
X, y = torch.cat(features), torch.cat(labels)

order = torch.randperm(len(y))
cut = int(0.8 * len(y))
train, test = order[:cut], order[cut:]

# Train only the last layer
opt = torch.optim.Adam(head.parameters(), lr=0.003)
for epoch in range(200):
    opt.zero_grad()
    nn.functional.cross_entropy(head(X[train]), y[train]).backward()
    opt.step()

with torch.no_grad():
    pred = head(X[test]).argmax(1)
print("\nTest accuracy:", round((pred == y[test]).float().mean().item(), 4))
for i, name in enumerate(data.classes):
    mask = y[test] == i
    print(f"  {name}: {int((pred[mask] == i).sum())}/{int(mask.sum())}")

(HERE.parent / "models").mkdir(exist_ok=True)
torch.save({"classes": data.classes, "state": model.state_dict()},
           HERE.parent / "models" / "leaf_model.pt")
print("Saved leaf_model.pt")
