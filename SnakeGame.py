import os
import telebot
from telebot.types import InlineKeyboardMarkup, InlineKeyboardButton

# Telegram tokenni environment variable orqali olish
TOKEN = os.getenv("8412801749:AAHRToJvbohX6sfR5cjit47nfq_sZEIgIBE")  # TOKEN → Railway da beriladigan variable name
bot = telebot.TeleBot(TOKEN)

@bot.message_handler(commands=['start'])
def start(message):
    markup = InlineKeyboardMarkup()
    markup.add(InlineKeyboardButton(
        "🎮 O'yinni boshlash",
        url="https://qilichovabbos.github.io/snake_game/"
    ))
    bot.send_message(
        message.chat.id,
        "Salom! Mini o'yinni boshlash uchun tugmani bosing:",
        reply_markup=markup
    )

print("Bot ishga tushdi ✅")
bot.polling()