--[[
═══════════════════════════════════════════════════════════════
    CONCURSEIRO NINJA - SISTEMA EDUCACIONAL
    Sistema completo de educação para OTServ
    
    Autor: Concurseiro Ninja Team
    Versão: 1.0.0
    Data: 2024
═══════════════════════════════════════════════════════════════
]]--

-- CONFIGURAÇÃO
EducationSystem = {
    version = "1.0.0",
    debug = true,
    
    -- Matérias disponíveis
    SUBJECTS = {
        PORTUGUES = 1,
        MATEMATICA = 2,
        INFORMATICA = 3,
        DIREITO = 4,
        HISTORIA = 5,
        GEOGRAFIA = 6,
        INGLES = 7,
        ATUALIDADES = 8
    },
    
    -- Níveis de dificuldade
    DIFFICULTY = {
        FACIL = 1,
        MEDIO = 2,
        DIFICIL = 3,
        EXPERT = 4
    },
    
    -- Storage base IDs
    STORAGE = {
        QUEST_BASE = 10000,       -- 10000-19999: Quests
        PROGRESS_BASE = 20000,     -- 20000-29999: Progresso
        SCORE_BASE = 30000,        -- 30000-39999: Pontuação
        LEVEL_BASE = 40000,        -- 40000-49999: Níveis acadêmicos
        STREAK_BASE = 50000,       -- 50000-59999: Sequências de estudo
        ACHIEVEMENT_BASE = 60000   -- 60000-69999: Conquistas
    },
    
    -- XP por nível acadêmico
    XP_TABLE = {
        [0] = 0,
        [1] = 1000,
        [2] = 2500,
        [3] = 5000,
        [4] = 8000,
        [5] = 12000,
        [6] = 17000,
        [7] = 23000,
        [8] = 30000,
        [9] = 40000,
        [10] = 50000
    },
    
    -- Multiplicadores de XP por dificuldade
    XP_MULTIPLIER = {
        [1] = 1.0,   -- Fácil
        [2] = 1.5,   -- Médio
        [3] = 2.0,   -- Difícil
        [4] = 3.0    -- Expert
    }
}

--[[
═══════════════════════════════════════════════════════════════
    FUNÇÕES DE QUEST
═══════════════════════════════════════════════════════════════
]]--

-- Definir progresso de uma quest
function EducationSystem.setQuestProgress(player, questId, progress)
    if not player then
        return false
    end
    
    local storageId = EducationSystem.STORAGE.QUEST_BASE + questId
    player:setStorageValue(storageId, progress)
    
    -- Log para debug
    if EducationSystem.debug then
        print(string.format("[Education] Player %s - Quest %d - Progress: %d%%", 
            player:getName(), questId, progress))
    end
    
    -- Salvar no banco de dados
    db.asyncQuery(string.format(
        "INSERT INTO player_quests (player_id, quest_id, progress, updated_at) " ..
        "VALUES (%d, %d, %d, NOW()) " ..
        "ON DUPLICATE KEY UPDATE progress = %d, updated_at = NOW()",
        player:getGuid(), questId, progress, progress
    ))
    
    return true
end

-- Obter progresso de uma quest
function EducationSystem.getQuestProgress(player, questId)
    if not player then
        return 0
    end
    
    local storageId = EducationSystem.STORAGE.QUEST_BASE + questId
    return player:getStorageValue(storageId) or 0
end

-- Verificar se quest está completa
function EducationSystem.isQuestComplete(player, questId)
    return EducationSystem.getQuestProgress(player, questId) >= 100
end

-- Completar quest e dar recompensas
function EducationSystem.completeQuest(player, questId, questData)
    if not player or not questData then
        return false
    end
    
    -- Verificar se já está completa
    if EducationSystem.isQuestComplete(player, questId) then
        return false
    end
    
    -- Marcar como completa (100%)
    EducationSystem.setQuestProgress(player, questId, 100)
    
    -- Dar XP de jogo
    if questData.rewardExp and questData.rewardExp > 0 then
        player:addExperience(questData.rewardExp, true)
    end
    
    -- Dar XP acadêmico
    if questData.academicXP and questData.subject then
        EducationSystem.addAcademicXP(player, questData.subject, questData.academicXP)
    end
    
    -- Dar itens
    if questData.rewardItems then
        for itemId, count in pairs(questData.rewardItems) do
            local item = player:addItem(itemId, count)
            if item then
                player:sendTextMessage(MESSAGE_EVENT_ADVANCE,
                    string.format("Você recebeu %dx %s!", count, item:getName()))
            end
        end
    end
    
    -- Dar moedas (gold)
    if questData.rewardGold and questData.rewardGold > 0 then
        player:addMoney(questData.rewardGold)
    end
    
    -- Efeitos visuais
    local position = player:getPosition()
    position:sendMagicEffect(CONST_ME_FIREWORK_BLUE)
    position:sendMagicEffect(CONST_ME_FIREWORK_YELLOW)
    
    -- Mensagens
    player:say("QUEST COMPLETA!", TALKTYPE_MONSTER_SAY)
    player:sendTextMessage(MESSAGE_EVENT_ADVANCE,
        string.format("🎉 Parabéns! Você completou: %s", questData.name))
    
    -- Registrar no banco
    db.asyncQuery(string.format(
        "UPDATE player_quests SET completed = 1, completed_at = NOW() " ..
        "WHERE player_id = %d AND quest_id = %d",
        player:getGuid(), questId
    ))
    
    -- Log
    if EducationSystem.debug then
        print(string.format("[Education] Player %s completed quest: %s (ID: %d)", 
            player:getName(), questData.name, questId))
    end
    
    return true
end

--[[
═══════════════════════════════════════════════════════════════
    SISTEMA DE XP ACADÊMICO
═══════════════════════════════════════════════════════════════
]]--

-- Adicionar XP acadêmico
function EducationSystem.addAcademicXP(player, subject, amount)
    if not player or not subject or amount <= 0 then
        return false
    end
    
    local storageId = EducationSystem.STORAGE.SCORE_BASE + subject
    local currentXP = player:getStorageValue(storageId) or 0
    local newXP = currentXP + amount
    
    player:setStorageValue(storageId, newXP)
    
    -- Verificar level up acadêmico
    local oldLevel = EducationSystem.getAcademicLevel(player, subject, currentXP)
    local newLevel = EducationSystem.getAcademicLevel(player, subject, newXP)
    
    if newLevel > oldLevel then
        -- LEVEL UP ACADÊMICO!
        local levelStorageId = EducationSystem.STORAGE.LEVEL_BASE + subject
        player:setStorageValue(levelStorageId, newLevel)
        
        -- Efeitos
        local position = player:getPosition()
        position:sendMagicEffect(CONST_ME_STUN)
        position:sendMagicEffect(CONST_ME_MAGIC_BLUE)
        
        -- Mensagens
        local subjectName = EducationSystem.getSubjectName(subject)
        player:say(string.format("LEVEL UP em %s!", subjectName), TALKTYPE_MONSTER_SAY)
        player:sendTextMessage(MESSAGE_EVENT_ADVANCE,
            string.format("📚 Você alcançou nível %d em %s!", newLevel, subjectName))
        
        -- Log
        if EducationSystem.debug then
            print(string.format("[Education] Player %s - Level Up! Subject: %s, Level: %d", 
                player:getName(), subjectName, newLevel))
        end
    end
    
    -- Salvar no banco
    db.asyncQuery(string.format(
        "INSERT INTO academic_progress (player_id, subject_id, xp, level, last_study) " ..
        "VALUES (%d, %d, %d, %d, NOW()) " ..
        "ON DUPLICATE KEY UPDATE xp = %d, level = %d, last_study = NOW()",
        player:getGuid(), subject, newXP, newLevel, newXP, newLevel
    ))
    
    return true
end

-- Calcular nível acadêmico baseado em XP
function EducationSystem.getAcademicLevel(player, subject, xp)
    xp = xp or EducationSystem.getAcademicXP(player, subject)
    
    for level = 10, 0, -1 do
        if xp >= EducationSystem.XP_TABLE[level] then
            return level
        end
    end
    
    return 0
end

-- Obter XP acadêmico atual
function EducationSystem.getAcademicXP(player, subject)
    if not player or not subject then
        return 0
    end
    
    local storageId = EducationSystem.STORAGE.SCORE_BASE + subject
    return player:getStorageValue(storageId) or 0
end

-- Obter XP necessário para próximo nível
function EducationSystem.getXPForNextLevel(player, subject)
    local currentXP = EducationSystem.getAcademicXP(player, subject)
    local currentLevel = EducationSystem.getAcademicLevel(player, subject, currentXP)
    
    if currentLevel >= 10 then
        return 0  -- Nível máximo
    end
    
    return EducationSystem.XP_TABLE[currentLevel + 1] - currentXP
end

--[[
═══════════════════════════════════════════════════════════════
    SISTEMA DE PERGUNTAS
═══════════════════════════════════════════════════════════════
]]--

-- Fazer uma pergunta ao jogador
function EducationSystem.askQuestion(player, questionData)
    if not player or not questionData then
        return false
    end
    
    -- Armazenar pergunta ativa
    player.activeQuestion = questionData
    player.questionStartTime = os.time()
    
    -- Criar janela modal
    local modalId = 1000 + (questionData.id or 0)
    local modal = ModalWindow(modalId, questionData.question, "")
    
    -- Adicionar opções
    if questionData.options then
        for i, option in ipairs(questionData.options) do
            modal:addChoice(i, option)
        end
    end
    
    -- Botões
    modal:addButton(100, "Confirmar")
    modal:addButton(101, "Pular")
    
    modal:setDefaultEnterButton(100)
    modal:setDefaultEscapeButton(101)
    
    -- Enviar para o jogador
    modal:sendToPlayer(player)
    
    return true
end

-- Verificar resposta do jogador
function EducationSystem.checkAnswer(player, questionId, selectedOption)
    if not player then
        return false
    end
    
    local question = player.activeQuestion
    
    -- Verificar se é a pergunta correta
    if not question or question.id ~= questionId then
        return false
    end
    
    -- Calcular tempo de resposta
    local answerTime = os.time() - (player.questionStartTime or 0)
    
    -- Verificar se está correta
    local isCorrect = (selectedOption == question.correctAnswer)
    
    -- Calcular XP baseado em dificuldade e tempo
    local baseXP = question.xpReward or 100
    local difficultyMultiplier = EducationSystem.XP_MULTIPLIER[question.difficulty or 1]
    local timeBonus = 1.0
    
    -- Bônus por responder rápido (até 50% extra)
    if answerTime < 10 then
        timeBonus = 1.5
    elseif answerTime < 30 then
        timeBonus = 1.25
    elseif answerTime < 60 then
        timeBonus = 1.1
    end
    
    local finalXP = math.floor(baseXP * difficultyMultiplier * timeBonus)
    
    if isCorrect then
        -- RESPOSTA CORRETA!
        player:sendTextMessage(MESSAGE_EVENT_ADVANCE, 
            "✅ CORRETO! +" .. finalXP .. " XP Acadêmico")
        player:getPosition():sendMagicEffect(CONST_ME_FIREWORK_GREEN)
        
        -- Dar XP
        if question.subject then
            EducationSystem.addAcademicXP(player, question.subject, finalXP)
        end
        
        -- XP de jogo também (menor)
        player:addExperience(math.floor(finalXP / 2), true)
        
        -- Atualizar streak
        EducationSystem.updateStreak(player, question.subject, true)
        
    else
        -- RESPOSTA INCORRETA
        player:sendTextMessage(MESSAGE_STATUS_WARNING, 
            "❌ Incorreto. Resposta certa: " .. question.options[question.correctAnswer])
        player:getPosition():sendMagicEffect(CONST_ME_POFF)
        
        -- Resetar streak
        EducationSystem.updateStreak(player, question.subject, false)
        
        -- XP de consolação (25%)
        if question.subject then
            EducationSystem.addAcademicXP(player, question.subject, math.floor(finalXP * 0.25))
        end
    end
    
    -- Mostrar explicação
    if question.explanation then
        player:showTextDialog(question.textId or 1950, question.explanation)
    end
    
    -- Salvar histórico
    db.asyncQuery(string.format(
        "INSERT INTO question_history " ..
        "(player_id, question_id, is_correct, answer_time, timestamp) " ..
        "VALUES (%d, %d, %d, %d, NOW())",
        player:getGuid(), questionId, isCorrect and 1 or 0, answerTime
    ))
    
    -- Limpar pergunta ativa
    player.activeQuestion = nil
    player.questionStartTime = nil
    
    return isCorrect
end

--[[
═══════════════════════════════════════════════════════════════
    SISTEMA DE STREAK (SEQUÊNCIA DE ACERTOS)
═══════════════════════════════════════════════════════════════
]]--

function EducationSystem.updateStreak(player, subject, isCorrect)
    if not player or not subject then
        return
    end
    
    local storageId = EducationSystem.STORAGE.STREAK_BASE + subject
    local currentStreak = player:getStorageValue(storageId) or 0
    
    if isCorrect then
        currentStreak = currentStreak + 1
        player:setStorageValue(storageId, currentStreak)
        
        -- Mensagem de streak
        if currentStreak >= 5 then
            player:sendTextMessage(MESSAGE_STATUS_CONSOLE_ORANGE,
                string.format("🔥 Sequência de %d acertos!", currentStreak))
        end
        
        -- Conquistas de streak
        if currentStreak == 10 then
            EducationSystem.unlockAchievement(player, "streak_10")
        elseif currentStreak == 25 then
            EducationSystem.unlockAchievement(player, "streak_25")
        elseif currentStreak == 50 then
            EducationSystem.unlockAchievement(player, "streak_50")
        end
    else
        -- Perdeu o streak
        if currentStreak >= 5 then
            player:sendTextMessage(MESSAGE_STATUS_WARNING,
                string.format("Você perdeu sua sequência de %d acertos.", currentStreak))
        end
        player:setStorageValue(storageId, 0)
    end
end

--[[
═══════════════════════════════════════════════════════════════
    SISTEMA DE CONQUISTAS
═══════════════════════════════════════════════════════════════
]]--

function EducationSystem.unlockAchievement(player, achievementId)
    if not player or not achievementId then
        return false
    end
    
    -- Verificar se já tem
    local storageId = EducationSystem.STORAGE.ACHIEVEMENT_BASE + 
        (type(achievementId) == "string" and math.abs(string.len(achievementId)) or achievementId)
    
    if player:getStorageValue(storageId) > 0 then
        return false  -- Já tem
    end
    
    player:setStorageValue(storageId, 1)
    
    -- Mensagem
    player:sendTextMessage(MESSAGE_EVENT_ADVANCE,
        "🏆 Conquista desbloqueada: " .. achievementId)
    player:getPosition():sendMagicEffect(CONST_ME_FIREWORK_YELLOW)
    
    -- Salvar no banco
    db.asyncQuery(string.format(
        "INSERT INTO player_achievements (player_id, achievement_id, unlocked_at) " ..
        "VALUES (%d, '%s', NOW())",
        player:getGuid(), achievementId
    ))
    
    return true
end

--[[
═══════════════════════════════════════════════════════════════
    FUNÇÕES AUXILIARES
═══════════════════════════════════════════════════════════════
]]--

-- Nome da matéria
function EducationSystem.getSubjectName(subject)
    local names = {
        [EducationSystem.SUBJECTS.PORTUGUES] = "Português",
        [EducationSystem.SUBJECTS.MATEMATICA] = "Matemática",
        [EducationSystem.SUBJECTS.INFORMATICA] = "Informática",
        [EducationSystem.SUBJECTS.DIREITO] = "Direito",
        [EducationSystem.SUBJECTS.HISTORIA] = "História",
        [EducationSystem.SUBJECTS.GEOGRAFIA] = "Geografia",
        [EducationSystem.SUBJECTS.INGLES] = "Inglês",
        [EducationSystem.SUBJECTS.ATUALIDADES] = "Atualidades"
    }
    return names[subject] or "Desconhecido"
end

-- Mostrar progresso geral do jogador
function EducationSystem.showProgress(player)
    if not player then
        return
    end
    
    local message = "📊 SEU PROGRESSO ACADÊMICO:\n\n"
    
    for subjectId, subjectName in pairs({
        [EducationSystem.SUBJECTS.PORTUGUES] = "Português",
        [EducationSystem.SUBJECTS.MATEMATICA] = "Matemática",
        [EducationSystem.SUBJECTS.INFORMATICA] = "Informática",
        [EducationSystem.SUBJECTS.DIREITO] = "Direito"
    }) do
        local xp = EducationSystem.getAcademicXP(player, subjectId)
        local level = EducationSystem.getAcademicLevel(player, subjectId, xp)
        local nextLevelXP = EducationSystem.getXPForNextLevel(player, subjectId)
        
        message = message .. string.format(
            "%s: Nível %d (%d XP) - Faltam %d XP\n",
            subjectName, level, xp, nextLevelXP
        )
    end
    
    player:showTextDialog(1950, message)
end

-- Inicialização
print(string.format(">> Education System v%s loaded successfully!", EducationSystem.version))
print(">> Subjects: " .. #EducationSystem.SUBJECTS)
print(">> Storage ranges configured: Quest(%d-%d), Progress(%d-%d), Score(%d-%d)",
    EducationSystem.STORAGE.QUEST_BASE, EducationSystem.STORAGE.QUEST_BASE + 9999,
    EducationSystem.STORAGE.PROGRESS_BASE, EducationSystem.STORAGE.PROGRESS_BASE + 9999,
    EducationSystem.STORAGE.SCORE_BASE, EducationSystem.STORAGE.SCORE_BASE + 9999)
