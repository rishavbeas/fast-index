"use server";

import sql from "@/lib/db";

export async function submitLead(formData: { name: string; email: string; website_url: string }) {
  try {
    const { name, email, website_url } = formData;

    // 0. Basic Validation
    if (!name || !email || !website_url) {
      return { success: false, error: "All fields are required" };
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return { success: false, error: "Invalid email address" };
    }

    try {
      new URL(website_url);
    } catch {
      return { success: false, error: "Invalid website URL" };
    }

    // 1. Ensure table exists
    await sql`
      CREATE TABLE IF NOT EXISTS leads (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        website_url TEXT NOT NULL,
        website_name TEXT NOT NULL DEFAULT 'site-indexer.com',
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      )
    `;

    // 2. Insert data
    await sql`
      INSERT INTO leads (name, email, website_url, website_name)
      VALUES (${name}, ${email}, ${website_url}, 'site-indexer.com')
    `;

    return { success: true };
  } catch (error) {
    console.error("Database Error:", error);
    return { success: false, error: "System failure: Unable to process request" };
  }
}

export async function submitContact(formData: { name: string; email: string; message: string }) {
  try {
    const { name, email, message } = formData;

    if (!name || !email || !message) {
      return { success: false, error: "All fields are required" };
    }

    // Reuse or create a new table for messages
    await sql`
      CREATE TABLE IF NOT EXISTS contact_messages (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        message TEXT NOT NULL,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      )
    `;

    await sql`
      INSERT INTO contact_messages (name, email, message)
      VALUES (${name}, ${email}, ${message})
    `;

    return { success: true };
  } catch (error) {
    console.error("Contact Form Error:", error);
    return { success: false, error: "Failed to transmit message" };
  }
}

export async function submitNewsletter(email: string) {
  try {
    if (!email || !email.includes("@")) {
      return { success: false, error: "Invalid email" };
    }

    await sql`
      CREATE TABLE IF NOT EXISTS newsletter_subs (
        id SERIAL PRIMARY KEY,
        email TEXT NOT NULL UNIQUE,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      )
    `;

    await sql`
      INSERT INTO newsletter_subs (email)
      VALUES (${email})
      ON CONFLICT (email) DO NOTHING
    `;

    return { success: true };
  } catch (error) {
    console.error("Newsletter Error:", error);
    return { success: false, error: "Subscription failed" };
  }
}
