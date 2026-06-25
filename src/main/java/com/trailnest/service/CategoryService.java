package com.trailnest.service;

import com.trailnest.entity.Category;
import com.trailnest.exception.DuplicateResourceException;
import com.trailnest.exception.ResourceNotFoundException;
import com.trailnest.repository.CategoryRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class CategoryService {

    private static final Logger log = LoggerFactory.getLogger(CategoryService.class);

    private final CategoryRepository categoryRepository;

    public CategoryService(CategoryRepository categoryRepository) {
        this.categoryRepository = categoryRepository;
    }

    public List<Category> findAll() {
        return categoryRepository.findAll();
    }

    public Category findById(Long id) {
        return categoryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Categoria cu id " + id + " nu există"));
    }

    public Category create(Category category) {
        if (categoryRepository.existsByNameIgnoreCase(category.getName())) {
            throw new DuplicateResourceException("Categoria există deja");
        }
        log.info("Creată categorie: {}", category.getName());
        return categoryRepository.save(category);
    }

    public Category update(Long id, Category updated) {
        Category existing = findById(id);
        if (!existing.getName().equalsIgnoreCase(updated.getName())
                && categoryRepository.existsByNameIgnoreCase(updated.getName())) {
            throw new DuplicateResourceException("Categoria există deja");
        }
        existing.setName(updated.getName());
        existing.setDescription(updated.getDescription());
        log.info("Actualizată categorie id={}", id);
        return categoryRepository.save(existing);
    }

    public void delete(Long id) {
        if (!categoryRepository.existsById(id)) {
            throw new ResourceNotFoundException("Categoria cu id " + id + " nu există");
        }
        categoryRepository.deleteById(id);
        log.info("Ștearsă categorie id={}", id);
    }
}
