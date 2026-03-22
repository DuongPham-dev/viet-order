interface QRCodePreviewProps {
  value: string; // URL string từ buildTableQRValue()
  size?: number;
}

export default function QRCodePreview(props: QRCodePreviewProps) {
  // ...render logic here
  return <div>QRCodePreview</div>;
}
