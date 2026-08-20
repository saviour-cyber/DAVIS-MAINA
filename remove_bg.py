from PIL import Image
import os

input_path = 'client/public/logo.jpg'
output_path = 'client/public/logo.png'

print("Using color-distance method...")
img = Image.open(input_path).convert("RGBA")
pixels = img.load()
width, height = img.size

bg_color = pixels[0, 0] # Assuming top-left is background
tolerance = 70

for y in range(height):
    for x in range(width):
        r, g, b, a = pixels[x, y]
        dist = ((r - bg_color[0])**2 + (g - bg_color[1])**2 + (b - bg_color[2])**2)**0.5
        if dist < tolerance:
            # Full transparent for background
            pixels[x, y] = (r, g, b, 0)
        elif dist < tolerance + 30:
            # Anti-aliasing / soft edge
            alpha = int(255 * (dist - tolerance) / 30)
            pixels[x, y] = (r, g, b, alpha)

img.save(output_path, "PNG")
print("Background removed using fallback method!")

# Delete the old jpg
if os.path.exists(output_path):
    os.remove(input_path)
