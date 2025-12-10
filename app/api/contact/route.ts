import { NextRequest, NextResponse } from "next/server"
import { z } from "zod"

// Validation schema for the contact form
const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
})

// Simple email service using a webhook or email service
// You can replace this with your preferred email service (SendGrid, Resend, etc.)
async function sendEmail(data: z.infer<typeof contactSchema>) {
  // Option 1: Using a webhook service like Zapier, Make.com, or n8n
  // Replace this URL with your webhook endpoint
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL || "https://your-webhook-url.com/contact"
  
  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: data.name,
        email: data.email,
        message: data.message,
        timestamp: new Date().toISOString(),
        source: "SAFR+ Website Contact Form",
      }),
    })

    if (!response.ok) {
      throw new Error(`Webhook failed: ${response.status}`)
    }

    return { success: true }
  } catch (error) {
    console.error("Email sending failed:", error)
    
    // Option 2: Fallback to console log for development
    if (process.env.NODE_ENV === "development") {
      console.log("=== CONTACT FORM SUBMISSION ===")
      console.log("Name:", data.name)
      console.log("Email:", data.email)
      console.log("Message:", data.message)
      console.log("Timestamp:", new Date().toISOString())
      console.log("================================")
      return { success: true }
    }
    
    throw error
  }
}

export async function POST(request: NextRequest) {
  try {
    // Parse and validate the request body
    const body = await request.json()
    const validatedData = contactSchema.parse(body)

    // Send the email
    await sendEmail(validatedData)

    // Return success response
    return NextResponse.json(
      { 
        success: true, 
        message: "Message sent successfully" 
      },
      { status: 200 }
    )
  } catch (error) {
    console.error("Contact form error:", error)

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { 
          success: false, 
          message: "Invalid form data", 
          errors: error.errors 
        },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { 
        success: false, 
        message: "Failed to send message. Please try again later." 
      },
      { status: 500 }
    )
  }
} 