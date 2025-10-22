import OpenAI from "openai";

// Reference to javascript_openai blueprint
// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user

const openai = process.env.OPENAI_API_KEY 
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

export async function analyzeCSVData(
  userQuestion: string,
  csvData: any[],
  headers: string[]
): Promise<string> {
  if (!openai) {
    throw new Error("OpenAI API key is not configured. Please add OPENAI_API_KEY to your environment variables.");
  }

  try {
    // Prepare CSV context (sample first 20 rows for context)
    const sampleData = csvData.slice(0, 20);
    const dataContext = `
CSV Headers: ${headers.join(", ")}
Number of Rows: ${csvData.length}
Number of Columns: ${headers.length}

Sample Data (first 20 rows):
${JSON.stringify(sampleData, null, 2)}
    `.trim();

    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        {
          role: "system",
          content: `You are an expert data analyst helping users understand their CSV data. 
Provide clear, actionable insights in a friendly, conversational tone. 
When analyzing data, be specific and mention actual values from the dataset.
Format your responses in a clean, readable way.`
        },
        {
          role: "user",
          content: `Here is my CSV data:\n\n${dataContext}\n\nQuestion: ${userQuestion}`
        }
      ],
      max_completion_tokens: 2048,
    });

    return response.choices[0].message.content || "I couldn't generate a response. Please try again.";
  } catch (error: any) {
    console.error("OpenAI API error:", error);
    throw new Error(`AI analysis failed: ${error.message}`);
  }
}

export async function generateChatTitle(firstMessage: string): Promise<string> {
  if (!openai) {
    return "New Chat";
  }

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        {
          role: "system",
          content: "Generate a short, descriptive title (3-6 words) for this conversation. Respond with only the title, no quotes or extra text."
        },
        {
          role: "user",
          content: firstMessage
        }
      ],
      max_completion_tokens: 20,
    });

    return response.choices[0].message.content?.trim() || "New Chat";
  } catch (error) {
    console.error("Error generating title:", error);
    return "New Chat";
  }
}
