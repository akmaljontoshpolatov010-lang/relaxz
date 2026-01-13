import logging
from aiogram import Bot, Dispatcher, types
from aiogram.utils import executor
from aiogram.types import WebAppInfo, ReplyKeyboardMarkup, KeyboardButton

API_TOKEN = '8374498380:AAEl75p0xZB5eMKWDAE__QrqYuAGqFSPBrI' # BotFatherdan olgan token

bot = Bot(token=API_TOKEN)
dp = Dispatcher(bot)

@dp.message_handler(commands=['start'])
async def send_welcome(message: types.Message):
    # WebApp havolasi
    web_app_url = "https://username.github.io/relax/" # O'zingizning havolangizni qo'ying
    
    # Tugma yaratish
    markup = ReplyKeyboardMarkup(resize_keyboard=True)
    markup.add(KeyboardButton(text="O'yinni boshlash 🚀", web_app=WebAppInfo(url=web_app_url)))
    
    await message.answer(
        "Salom! Relax botga xush kelibsiz.\nPastdagi tugmani bosing va tanga yig'ishni boshlang!", 
        reply_markup=markup
    )

if __name__ == '__main__':
    logging.basicConfig(level=logging.INFO)
    executor.start_polling(dp, skip_updates=True)import logging
from aiogram import Bot, Dispatcher, types
from aiogram.utils import executor
from aiogram.types import WebAppInfo, ReplyKeyboardMarkup, KeyboardButton

API_TOKEN = 'BOT_TOKENINGIZ' # BotFatherdan olgan token

bot = Bot(token=API_TOKEN)
dp = Dispatcher(bot)

@dp.message_handler(commands=['start'])
async def send_welcome(message: types.Message):
    # WebApp havolasi
    web_app_url = "https://username.github.io/relax/" # O'zingizning havolangizni qo'ying
    
    # Tugma yaratish
    markup = ReplyKeyboardMarkup(resize_keyboard=True)
    markup.add(KeyboardButton(text="O'yinni boshlash 🚀", web_app=WebAppInfo(url=web_app_url)))
    
    await message.answer(
        "Salom! Relax botga xush kelibsiz.\nPastdagi tugmani bosing va tanga yig'ishni boshlang!", 
        reply_markup=markup
    )

if __name__ == '__main__':
    logging.basicConfig(level=logging.INFO)
    executor.start_polling(dp, skip_updates=True)