import streamlit as st
from google import genai
import json

# Initialize the client (requires GEMINI_API_KEY environment variable)
client = genai.Client()

st.set_page_config(page_title="Biz Promo Generator", page_icon="📢")
st.title("📢 Instant Business Poster Copy Generator")
st.write("Turn your services, treatments, or menu updates into clean marketing copy in seconds.")

# User inputs
biz_name = st.text_input("Business Name", placeholder="e.g., Khushi Beauty Parlour")
services = st.text_area("Enter Services & Pricing or Special Offer details", 
                        placeholder="e.g., Hair Botox - ₹4000, Keratin - ₹3000, Women's Day Special 20% off!")
language = st.selectbox("Select Copy Language", ["English", "Marathi", "Hindi", "Hinglish"])

if st.button("Generate Poster Copy", type="primary"):
    if not biz_name or not services:
        st.warning("Please fill in both fields.")
    else:
        with st.spinner("Gemma 4 is crafting your copy..."):
            
            prompt = f"""
            Generate promotional poster content for:
            Business Name: {biz_name}
            Services/Offers: {services}
            Target Language: {language}
            """
            
            response = client.models.generate_content(
                model='gemma4-12b',
                contents=prompt
            )
            
            try:
                # Parsing the structured output
                data = json.loads(response.text)
                
                st.success("🎉 Copy Generated Successfully!")
                
                st.subheader(f"🔥 Headline: {data.get('headline', '')}")
                
                st.markdown("### 📋 Service / Price Card Layout")
                st.info(data.get('body_content', ''))
                
                st.markdown(f"**⚡ Call to Action:** `{data.get('cta', '')}`")
                
            except Exception:
                # Fallback if text format slips through JSON parsing
                st.markdown("### 📝 Your Poster Copy Layout")
                st.write(response.text)