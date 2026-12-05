import { ogCard, ogSize } from "@/lib/og";

export const alt = "Rajesh Jadhav, backend engineer working in Java and Spring Boot";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogCard("Backend engineering in Java, Spring Boot and Kafka.", "Software Engineer");
}
